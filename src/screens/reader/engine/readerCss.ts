import { Borders, Fonts, Layout, Radius, ReaderLayout, Space } from '@/constants';

import type { BlockKind, BookFormat, ReaderEngineStyle } from '../types';
import { BLOCK_KINDS, getBlockTypography, isHeadingKind, PDF_TYPOGRAPHY } from './typography';

const px = (value: number) => `${value}px`;

function blockRules(style: ReaderEngineStyle, kind: BlockKind, fontSize: number, lineSpacing: number) {
  const type = getBlockTypography(kind, fontSize, lineSpacing);
  return `.k-${kind}{font-size:${px(type.fontSize)};line-height:${px(type.lineHeight)};font-weight:${type.fontWeight};font-style:${type.italic ? 'italic' : 'normal'};letter-spacing:${px(type.letterSpacing)};color:${style[type.ink]};${isHeadingKind(kind) ? `margin-top:${px(Space.md)};` : ''}}`;
}

function sharedRules(style: ReaderEngineStyle, bottomPadding: number) {
  return [
    `html,body{margin:0;padding:0;background:${style.background};-webkit-user-select:none;user-select:none;-webkit-touch-callout:none;-webkit-tap-highlight-color:transparent;-webkit-text-size-adjust:100%;}`,
    `body{overflow-x:hidden;}`,
    `#root{position:relative;box-sizing:border-box;padding-bottom:${px(bottomPadding)};}`,
    `#marks{position:absolute;left:0;top:0;right:0;bottom:0;pointer-events:none;z-index:0;}`,
    `#content{position:relative;z-index:1;}`,
    `.mark{position:absolute;border-radius:${px(ReaderLayout.highlightRadius)};}`,
    `.blk,.ln{font-family:${Fonts.serif};margin:0;}`,
    `.k-quote{position:relative;padding:0 ${px(Space.md)};}`,
    `.k-quote::before{content:'';position:absolute;left:${px(-Space.sm)};top:0;bottom:0;width:${px(ReaderLayout.quoteBorderWidth)};background:${style.accent};}`,
    `.blk.k-quote::before,.ln.k-quote.qs::before{top:${px(ReaderLayout.quoteRuleInsetTop)};border-top-left-radius:${px(Radius.full)};border-top-right-radius:${px(Radius.full)};}`,
    `.blk.k-quote::before,.ln.k-quote.qe::before{bottom:${px(ReaderLayout.quoteRuleInsetBottom)};border-bottom-left-radius:${px(Radius.full)};border-bottom-right-radius:${px(Radius.full)};}`,
    `.first{margin-top:0;}`,
  ];
}

function epubRules(style: ReaderEngineStyle) {
  return [
    `#root{max-width:${px(Layout.readingMaxWidth)};margin:0 auto;padding-left:${px(Space.xl)};padding-right:${px(Space.xl)};padding-top:${px(Space.xl)};}`,
    `.blk{position:relative;margin-bottom:${px(ReaderLayout.paragraphGap)};}`,
    `.divider{display:flex;align-items:center;gap:${px(Space.md)};padding:${px(Space.xxl)} 0;color:${style.textMuted};}`,
    `.divider span{flex:1;height:${px(Borders.hairline)};background:${style.border};}`,
    `.divider svg{width:${px(Space.md + Space.xxs)};height:${px(Space.md + Space.xxs)};}`,
    ...BLOCK_KINDS.map((kind) => blockRules(style, kind, style.fontSize, style.lineSpacing)),
  ];
}

function pdfRules(style: ReaderEngineStyle) {
  return [
    `html,body{background:${style.surface};}`,
    `#root{padding-top:${px(Space.md)};}`,
    `#marks{z-index:2;mix-blend-mode:multiply;}`,
    `.page{position:relative;overflow:hidden;background:${style.background};border-top:${px(Borders.hairline)} solid ${style.border};border-bottom:${px(Borders.hairline)} solid ${style.border};margin-bottom:${px(Space.md)};}`,
    `.page-body{position:absolute;left:0;top:0;box-sizing:border-box;width:${px(ReaderLayout.pdfPageWidth)};height:${px(ReaderLayout.pdfPageHeight)};padding:${px(Space.xl)};transform-origin:0 0;}`,
    `.ln{white-space:pre;position:relative;}`,
    `.ln.be{margin-bottom:${px(ReaderLayout.paragraphGap)};}`,
    ...BLOCK_KINDS.map((kind) => blockRules(style, kind, PDF_TYPOGRAPHY.fontSize, PDF_TYPOGRAPHY.lineSpacing)),
  ];
}

export function buildReaderCss(style: ReaderEngineStyle, format: BookFormat, bottomPadding: number) {
  const rules = [...sharedRules(style, bottomPadding), ...(format === 'epub' ? epubRules(style) : pdfRules(style))];
  return rules.join('\n');
}
