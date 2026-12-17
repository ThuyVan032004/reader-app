import { useEffect, useImperativeHandle, useRef, useState, type Ref } from 'react';
import { ActivityIndicator, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { WebView, type WebViewMessageEvent, type WebViewNavigation, type WebViewProps } from 'react-native-webview';

import { AppIcon, AppText } from '@/components';
import type { ReadingPalette } from '@/constants';
import { ReaderControl, ReaderLayout } from '@/constants';

import { buildInjection, buildReaderCss, buildReaderHtml, positionOfAnchor } from '../engine';
import type { ReaderBook, ReaderHighlight, ReaderLocation, ReaderPosition, TextSelection, TocEntry } from '../types';
import { toEngineStyle, toEngineHighlights, parseEngineMessage, isInlineDocumentUrl } from '../reader.helper';
import { styles } from './styles';

export interface ReaderContentHandler {
  goTo: (position: ReaderPosition) => void;
  clearTextSelection: () => void;
}

export interface ReaderContentProps {
  ref?: Ref<ReaderContentHandler>;
  book: ReaderBook;
  palette: ReadingPalette;
  fontSize: number;
  lineSpacing: number;
  highlights: ReaderHighlight[];
  onToc: (entries: TocEntry[]) => void;
  onRelocated: (location: ReaderLocation) => void;
  onSelectText: (textSelection: TextSelection) => void;
}

type EngineStatus = 'loading' | 'ready' | 'error';

export function ReaderContent({
  ref,
  book,
  palette,
  fontSize,
  lineSpacing,
  highlights,
  onToc,
  onRelocated,
  onSelectText,
}: ReaderContentProps) {
  const insets = useSafeAreaInsets();
  const webView = useRef<WebView<WebViewProps>>(null);
  const [status, setStatus] = useState<EngineStatus>('loading');
  const [errorMessage, setErrorMessage] = useState('');
  const bottomPadding = ReaderLayout.toolbarClearance + insets.bottom;
  const engineStyle = toEngineStyle(palette, fontSize, lineSpacing);
  const engineHighlights = toEngineHighlights(highlights, palette);
  const css = buildReaderCss(engineStyle, book.format, bottomPadding);

  const [html] = useState(() =>
    buildReaderHtml({
      file: book.file,
      contentType: book.contentType,
      initial: book.progress,
      style: engineStyle,
      highlights: engineHighlights,
      bottomPadding,
    })
  );

  function inject(method: string, payload: unknown) {
    webView.current?.injectJavaScript(buildInjection(method, payload));
  }

  useImperativeHandle(ref, () => ({
    goTo: (position) => inject('goTo', position),
    clearTextSelection: () => inject('clearSelection', null),
  }));

  const ready = status === 'ready';

  useEffect(() => {
    if (!ready) return;
    inject('setCss', css);
    inject('setPreviewInk', engineStyle.accentSoft);
  }, [ready, css, engineStyle.accentSoft]);

  const highlightsKey = JSON.stringify(engineHighlights);
  useEffect(() => {
    if (ready) inject('setHighlights', JSON.parse(highlightsKey));
  }, [ready, highlightsKey]);

  function selectHighlight(highlightId: string) {
    const highlight = highlights.find((item) => item.id === highlightId);
    if (!highlight) return;
    onSelectText({
      anchor: highlight.anchor,
      position: positionOfAnchor(highlight.anchor),
      quote: highlight.quote,
      contextBefore: highlight.contextBefore,
      contextAfter: highlight.contextAfter,
      highlightId: highlight.id,
    });
  }

  function handleMessage(event: WebViewMessageEvent) {
    const message = parseEngineMessage(event);
    if (!message) return;
    switch (message.type) {
      case 'ready':
        setStatus('ready');
        break;
      case 'toc':
        onToc(message.entries);
        break;
      case 'relocated':
        onRelocated(message.location);
        break;
      case 'select':
        onSelectText(message.selection);
        break;
      case 'pressHighlight':
        selectHighlight(message.id);
        break;
      case 'error':
        setErrorMessage(message.message);
        setStatus('error');
        break;
    }
  }

  function handleLoadError() {
    setErrorMessage('The book file could not be opened.');
    setStatus('error');
  }

  return (
    <View style={styles.scroll}>
      <WebView<WebViewProps>
        ref={webView}
        source={{ html }}
        originWhitelist={['*']}
        onShouldStartLoadWithRequest={(request: WebViewNavigation) => isInlineDocumentUrl(request.url)}
        onMessage={handleMessage}
        onError={handleLoadError}
        javaScriptEnabled
        setSupportMultipleWindows={false}
        overScrollMode="never"
        showsVerticalScrollIndicator={false}
        textZoom={100}
        style={[styles.scroll, { backgroundColor: palette.background }]}
      />
      {status !== 'ready' ? (
        <View style={[styles.engineOverlay, { backgroundColor: palette.background }]}>
          {status === 'loading' ? (
            <ActivityIndicator accessibilityLabel="Opening book" color={palette.accent} />
          ) : (
            <>
              <AppIcon name="book" size={ReaderControl.emptyIcon} color={palette.textMuted} />
              <AppText variant="smallStrong" style={{ color: palette.text }}>
                This book could not be opened
              </AppText>
              <AppText variant="caption" style={[styles.center, { color: palette.textMuted }]}>
                {errorMessage}
              </AppText>
            </>
          )}
        </View>
      ) : null}
    </View>
  );
}
