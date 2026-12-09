export const PRELUDE_SCRIPT = String.raw`
window.__readerKit = {
  escapeHtml: function (text) {
    return String(text).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  },
  scrollPercent: function () {
    var max = document.documentElement.scrollHeight - window.innerHeight;
    if (max <= 0) return 0;
    return Math.min(100, Math.max(0, (window.scrollY / max) * 100));
  },
  step: function (index) { return (index + 1) * 2; },
  index: function (step) { return Number(step) / 2 - 1; },
  pointCfi: function (spine, block, offset) {
    return 'epubcfi(/6/' + this.step(spine) + '!/4/' + this.step(block) + '/1:' + offset + ')';
  },
  POINT: /^epubcfi\(\/6\/(\d+)!\/4\/(\d+)\/1:(\d+)\)$/,
  RANGE: /^epubcfi\(\/6\/(\d+)!\/4,\/(\d+)\/1:(\d+),\/(\d+)\/1:(\d+)\)$/
};
`;

export const CORE_SCRIPT = String.raw`
(function () {
  var boot = window.__READER_BOOT__;
  var M = boot.metrics;
  var root = document.getElementById('root');
  var marks = document.getElementById('marks');
  var content = document.getElementById('content');
  var themeTag = document.getElementById('theme');
  var state = { highlights: boot.highlights, previewInk: boot.previewInk, preview: null, strips: {}, drag: null, touch: null, relocateTimer: null };
  var adapter;

  function post(message) {
    window.ReactNativeWebView.postMessage(JSON.stringify(message));
  }

  function fail(error) {
    post({ type: 'error', message: String((error && error.message) || error) });
  }

  function textParts(range) {
    var container = range.commonAncestorContainer;
    if (container.nodeType === 3) return [{ node: container, start: range.startOffset, end: range.endOffset }];
    var walker = document.createTreeWalker(container, NodeFilter.SHOW_TEXT);
    var parts = [];
    var node;
    while ((node = walker.nextNode())) {
      if (!range.intersectsNode(node)) continue;
      var start = node === range.startContainer ? range.startOffset : 0;
      var end = node === range.endContainer ? range.endOffset : node.length;
      if (end > start) parts.push({ node: node, start: start, end: end });
    }
    return parts;
  }

  function lineStrips(range) {
    var origin = root.getBoundingClientRect();
    var strips = [];
    textParts(range).forEach(function (part) {
      var lineHeight = adapter.lineHeightFor(part.node.parentElement);
      var sub = document.createRange();
      sub.setStart(part.node, part.start);
      sub.setEnd(part.node, part.end);
      Array.prototype.forEach.call(sub.getClientRects(), function (rect) {
        if (rect.width < M.thin) return;
        var top = Math.round(rect.top + rect.height / 2 - lineHeight / 2 - origin.top);
        var left = rect.left - origin.left;
        var right = rect.right - origin.left;
        var line = strips.find(function (strip) { return Math.abs(strip.top - top) < lineHeight / 2; });
        if (line) {
          line.left = Math.min(line.left, left);
          line.right = Math.max(line.right, right);
        } else {
          strips.push({ top: top, left: left, right: right, height: lineHeight });
        }
      });
    });
    return strips;
  }

  function paint(strip, ink) {
    var mark = document.createElement('div');
    mark.className = 'mark';
    mark.style.left = strip.left - M.bleed + 'px';
    mark.style.top = strip.top + M.topInset + 'px';
    mark.style.width = strip.right - strip.left + M.bleed * 2 + 'px';
    mark.style.height = strip.height - M.thin + 'px';
    mark.style.background = ink;
    marks.appendChild(mark);
  }

  function drawMarks() {
    marks.innerHTML = '';
    state.strips = {};
    state.highlights.forEach(function (highlight) {
      var range = adapter.rangeFromAnchor(highlight.anchor);
      if (!range) return;
      var strips = lineStrips(range);
      state.strips[highlight.id] = strips;
      strips.forEach(function (strip) { paint(strip, highlight.ink); });
    });
    if (state.preview) lineStrips(state.preview).forEach(function (strip) { paint(strip, state.previewInk); });
  }

  function highlightAt(x, y) {
    var origin = root.getBoundingClientRect();
    var px = x - origin.left;
    var py = y - origin.top;
    var ids = Object.keys(state.strips);
    for (var i = ids.length - 1; i >= 0; i--) {
      var hit = state.strips[ids[i]].some(function (strip) {
        return px >= strip.left - M.bleed && px <= strip.right + M.bleed && py >= strip.top && py <= strip.top + strip.height;
      });
      if (hit) return ids[i];
    }
    return null;
  }

  function wordAt(x, y) {
    var caret = document.caretRangeFromPoint ? document.caretRangeFromPoint(x, y) : null;
    if (!caret || caret.startContainer.nodeType !== 3 || !content.contains(caret.startContainer)) return null;
    var node = caret.startContainer;
    var text = node.data;
    var start = Math.min(caret.startOffset, text.length);
    var end = start;
    while (start > 0 && /\S/.test(text[start - 1])) start--;
    while (end < text.length && /\S/.test(text[end])) end++;
    if (start === end) return null;
    return { node: node, start: start, end: end, unit: adapter.unitOf(node) };
  }

  function comparePoints(aNode, aOffset, bNode, bOffset) {
    var probe = document.createRange();
    probe.setStart(aNode, aOffset);
    return probe.comparePoint(bNode, bOffset);
  }

  function spanWords(a, b) {
    var aFirst = comparePoints(a.node, a.start, b.node, b.start) >= 0;
    var first = aFirst ? a : b;
    var last = aFirst ? b : a;
    var range = document.createRange();
    range.setStart(first.node, first.start);
    range.setEnd(last.node, last.end);
    return range;
  }

  function overlappingHighlight(range) {
    var match = state.highlights.find(function (highlight) {
      var other = adapter.rangeFromAnchor(highlight.anchor);
      if (!other) return false;
      return comparePoints(other.startContainer, other.startOffset, range.endContainer, range.endOffset) > 0 &&
        comparePoints(range.startContainer, range.startOffset, other.endContainer, other.endOffset) > 0;
    });
    return match ? match.id : null;
  }

  function sendLocation() {
    post({ type: 'relocated', location: adapter.currentLocation() });
  }

  function scheduleLocation() {
    clearTimeout(state.relocateTimer);
    state.relocateTimer = setTimeout(sendLocation, M.debounceMs);
  }

  function goTo(position) {
    var top = adapter.offsetOf(position);
    if (top === null) return;
    window.scrollTo(0, Math.max(0, top));
    sendLocation();
  }

  function cancelTouch() {
    if (state.touch) clearTimeout(state.touch.timer);
    state.touch = null;
  }

  function beginDrag() {
    if (!state.touch || !adapter.canSelect) return;
    var word = wordAt(state.touch.x, state.touch.y);
    if (!word) return;
    state.drag = { anchor: word };
    state.preview = spanWords(word, word);
    drawMarks();
  }

  function finishDrag() {
    var range = state.preview;
    state.drag = null;
    if (!range) return;
    var selection = adapter.describe(range);
    selection.highlightId = overlappingHighlight(range);
    post({ type: 'select', selection: selection });
  }

  document.addEventListener('touchstart', function (event) {
    cancelTouch();
    if (event.touches.length !== 1) return;
    var touch = event.touches[0];
    state.touch = { x: touch.clientX, y: touch.clientY, moved: false, timer: setTimeout(beginDrag, M.longPressMs) };
  }, { passive: true });

  document.addEventListener('touchmove', function (event) {
    var touch = event.touches[0];
    if (state.drag) {
      event.preventDefault();
      var word = wordAt(touch.clientX, touch.clientY);
      if (!word || word.unit !== state.drag.anchor.unit) return;
      state.preview = spanWords(state.drag.anchor, word);
      drawMarks();
      return;
    }
    if (state.touch && Math.hypot(touch.clientX - state.touch.x, touch.clientY - state.touch.y) > M.slop) {
      clearTimeout(state.touch.timer);
      state.touch.moved = true;
    }
  }, { passive: false });

  document.addEventListener('touchend', function () {
    var touch = state.touch;
    cancelTouch();
    if (state.drag) {
      finishDrag();
      return;
    }
    if (!touch || touch.moved) return;
    var id = highlightAt(touch.x, touch.y);
    if (id) post({ type: 'pressHighlight', id: id });
  });

  document.addEventListener('touchcancel', function () {
    cancelTouch();
    if (state.drag) {
      state.drag = null;
      state.preview = null;
      drawMarks();
    }
  });

  window.addEventListener('scroll', scheduleLocation, { passive: true });
  window.addEventListener('resize', function () {
    adapter.layout();
    drawMarks();
  });
  window.addEventListener('error', function (event) { fail(event.error || event.message); });

  window.reader = {
    setCss: function (css) {
      var position = adapter.currentLocation().position;
      themeTag.textContent = css;
      adapter.layout();
      goTo(position);
      drawMarks();
    },
    setHighlights: function (highlights) {
      state.highlights = highlights;
      drawMarks();
    },
    setPreviewInk: function (ink) {
      state.previewInk = ink;
      drawMarks();
    },
    clearSelection: function () {
      state.preview = null;
      drawMarks();
    },
    goTo: goTo
  };

  try {
    adapter = window.__READER_ADAPTER__(boot, content, M);
    adapter.render();
    adapter.layout();
    requestAnimationFrame(function () {
      try {
        if (boot.initial) {
          var top = adapter.offsetOf(boot.initial);
          if (top !== null) window.scrollTo(0, Math.max(0, top));
        }
        drawMarks();
        post({ type: 'toc', entries: adapter.toc() });
        post({ type: 'ready' });
        sendLocation();
      } catch (error) {
        fail(error);
      }
    });
  } catch (error) {
    fail(error);
  }
})();
`;
