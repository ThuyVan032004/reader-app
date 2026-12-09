export const EPUB_ADAPTER_SCRIPT = String.raw`
window.__READER_ADAPTER__ = function (boot, content, M) {
  var kit = window.__readerKit;
  var file = boot.file;
  var BOOK_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 6.5C10 5 7 4.5 3.5 5v13c3.5-.5 6.5 0 8.5 1.5 2-1.5 5-2 8.5-1.5V5C17 4.5 14 5 12 6.5z"/><path d="M12 6.5v13"/></svg>';

  function blockAt(spine, block) {
    return content.querySelector('section[data-s="' + spine + '"] [data-b="' + block + '"]');
  }

  return {
    canSelect: boot.contentType === 'text',
    render: function () {
      var html = '';
      file.sections.forEach(function (section, spine) {
        if (spine > 0) html += '<div class="divider" aria-hidden="true"><span></span>' + BOOK_ICON + '<span></span></div>';
        html += '<section data-s="' + spine + '">';
        section.blocks.forEach(function (block, index) {
          html += '<p class="blk k-' + block.kind + (index === 0 ? ' first' : '') + '" data-b="' + index + '">' + kit.escapeHtml(block.text) + '</p>';
        });
        html += '</section>';
      });
      content.innerHTML = html;
    },
    layout: function () {},
    unitOf: function (node) {
      return node.parentElement ? node.parentElement.closest('section') : null;
    },
    lineHeightFor: function (element) {
      return parseFloat(getComputedStyle(element).lineHeight);
    },
    rangeFromAnchor: function (anchor) {
      if (anchor.kind !== 'cfi') return null;
      var match = kit.RANGE.exec(anchor.cfi);
      if (!match) return null;
      var spine = kit.index(match[1]);
      var startBlock = blockAt(spine, kit.index(match[2]));
      var endBlock = blockAt(spine, kit.index(match[4]));
      if (!startBlock || !endBlock || !startBlock.firstChild || !endBlock.firstChild) return null;
      var range = document.createRange();
      range.setStart(startBlock.firstChild, Math.min(Number(match[3]), startBlock.firstChild.length));
      range.setEnd(endBlock.firstChild, Math.min(Number(match[5]), endBlock.firstChild.length));
      return range;
    },
    describe: function (range) {
      var startBlock = range.startContainer.parentElement;
      var endBlock = range.endContainer.parentElement;
      var spine = Number(startBlock.closest('section').dataset.s);
      var startIndex = Number(startBlock.dataset.b);
      var endIndex = Number(endBlock.dataset.b);
      var start = range.startOffset;
      var end = range.endOffset;
      return {
        anchor: {
          kind: 'cfi',
          cfi: 'epubcfi(/6/' + kit.step(spine) + '!/4,/' + kit.step(startIndex) + '/1:' + start + ',/' + kit.step(endIndex) + '/1:' + end + ')'
        },
        position: { kind: 'cfi', locator: kit.pointCfi(spine, startIndex, start) },
        quote: range.toString(),
        contextBefore: startBlock.textContent.slice(Math.max(0, start - M.contextChars), start),
        contextAfter: endBlock.textContent.slice(end, end + M.contextChars)
      };
    },
    currentLocation: function () {
      var blocks = content.querySelectorAll('.blk');
      var current = blocks[0];
      for (var i = 0; i < blocks.length; i++) {
        if (blocks[i].getBoundingClientRect().bottom > 0) {
          current = blocks[i];
          break;
        }
      }
      var spine = Number(current.closest('section').dataset.s);
      var percent = kit.scrollPercent();
      return {
        position: { kind: 'cfi', locator: kit.pointCfi(spine, Number(current.dataset.b), 0) },
        percent: percent,
        page: Math.max(1, Math.round((percent / 100) * file.locationCount))
      };
    },
    offsetOf: function (position) {
      if (position.kind !== 'cfi') return null;
      var match = kit.POINT.exec(position.locator);
      if (!match) return null;
      var block = blockAt(kit.index(match[1]), kit.index(match[2]));
      if (!block) return null;
      return block.getBoundingClientRect().top + window.scrollY - M.scrollMargin;
    },
    toc: function () {
      return file.nav;
    }
  };
};
`;

export const PDF_ADAPTER_SCRIPT = String.raw`
window.__READER_ADAPTER__ = function (boot, content, M) {
  var kit = window.__readerKit;
  var file = boot.file;
  var scale = 1;

  function pageText(pageIndex) {
    return file.pages[pageIndex].items.map(function (item) { return item.str + (item.hasEOL ? '\n' : ''); }).join('');
  }

  function lineClass(items, index) {
    var item = items[index];
    var previous = items[index - 1];
    var next = items[index + 1];
    var names = ['ln', 'k-' + item.kind];
    if (!previous || !previous.endsBlock) names.push('first');
    if (item.endsBlock) names.push('be');
    if (item.kind === 'quote' && (!previous || previous.endsBlock)) names.push('qs');
    if (item.kind === 'quote' && (item.endsBlock || !next)) names.push('qe');
    return names.join(' ');
  }

  function locate(page, offset, isEnd) {
    var spans = page.querySelectorAll('span[data-o]');
    var previous = null;
    for (var i = 0; i < spans.length; i++) {
      var start = Number(spans[i].dataset.o);
      var node = spans[i].firstChild;
      if (offset < start || (isEnd && offset === start && previous)) {
        return isEnd && previous ? { node: previous, offset: previous.length } : { node: node, offset: 0 };
      }
      if (offset <= start + node.length) return { node: node, offset: offset - start };
      previous = node;
    }
    return previous ? { node: previous, offset: previous.length } : null;
  }

  return {
    canSelect: boot.contentType === 'text',
    render: function () {
      var html = '';
      file.pages.forEach(function (page, pageIndex) {
        html += '<div class="page" data-p="' + pageIndex + '"><div class="page-body">';
        var offset = 0;
        page.items.forEach(function (item, index) {
          html += '<div class="' + lineClass(page.items, index) + '"><span data-o="' + offset + '">' + kit.escapeHtml(item.str) + '</span></div>';
          offset += item.str.length + (item.hasEOL ? 1 : 0);
        });
        html += '</div></div>';
      });
      content.innerHTML = html;
    },
    layout: function () {
      scale = window.innerWidth / M.pageWidth;
      content.querySelectorAll('.page').forEach(function (page) {
        page.style.height = M.pageHeight * scale + 'px';
        page.firstChild.style.transform = 'scale(' + scale + ')';
      });
    },
    unitOf: function (node) {
      return node.parentElement ? node.parentElement.closest('.page') : null;
    },
    lineHeightFor: function (element) {
      return parseFloat(getComputedStyle(element).lineHeight) * scale;
    },
    rangeFromAnchor: function (anchor) {
      if (anchor.kind !== 'pdf') return null;
      var page = content.querySelector('.page[data-p="' + anchor.pageIndex + '"]');
      if (!page) return null;
      var start = locate(page, anchor.startOffset, false);
      var end = locate(page, anchor.endOffset, true);
      if (!start || !end) return null;
      var range = document.createRange();
      range.setStart(start.node, start.offset);
      range.setEnd(end.node, end.offset);
      return range;
    },
    describe: function (range) {
      var pageIndex = Number(this.unitOf(range.startContainer).dataset.p);
      var start = Number(range.startContainer.parentElement.dataset.o) + range.startOffset;
      var end = Number(range.endContainer.parentElement.dataset.o) + range.endOffset;
      var text = pageText(pageIndex);
      return {
        anchor: { kind: 'pdf', pageIndex: pageIndex, startOffset: start, endOffset: end },
        position: { kind: 'page', pageIndex: pageIndex },
        quote: text.slice(start, end),
        contextBefore: text.slice(Math.max(0, start - M.contextChars), start),
        contextAfter: text.slice(end, end + M.contextChars)
      };
    },
    currentLocation: function () {
      var pages = content.querySelectorAll('.page');
      var pageIndex = 0;
      for (var i = 0; i < pages.length; i++) {
        if (pages[i].getBoundingClientRect().bottom > 0) {
          pageIndex = i;
          break;
        }
      }
      return {
        position: { kind: 'page', pageIndex: pageIndex },
        percent: kit.scrollPercent(),
        page: pageIndex + 1
      };
    },
    offsetOf: function (position) {
      if (position.kind !== 'page') return null;
      var page = content.querySelector('.page[data-p="' + position.pageIndex + '"]');
      if (!page) return null;
      return page.getBoundingClientRect().top + window.scrollY - M.scrollMargin;
    },
    toc: function () {
      return file.outline;
    }
  };
};
`;
