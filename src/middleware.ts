import { defineMiddleware } from 'astro:middleware';

/**
 * Typography helper: keeps short hyphenated compounds (e.g. "up-to-date") on one line.
 * Browsers break lines after a hyphen, which produces splits such as "high-" / "impact".
 * We wrap compounds like "high-impact" or "e-commerce" in <span class="nw"> inside
 * headings, paragraphs, list items, table cells and labels. It runs at build time for static pages
 * (and in `astro dev`), so no JavaScript is shipped to the browser.
 */
const HEADING = /<(h[1-4]|legend|dt|summary|p|li|dd|td|th|label)(\s[^>]*)?>([\s\S]*?)<\/\1>/gi;
const COMPOUND = /([A-Za-z0-9’']+(?:-[A-Za-z0-9’']+)+)/g;

function wrapCompounds(inner: string): string {
  // Only touch text between tags, never attribute values.
  return inner.replace(/(^|>)([^<]+)/g, (_m, lead: string, text: string) =>
    lead + text.replace(COMPOUND, '<span class="nw">$1</span>'),
  );
}

export const onRequest = defineMiddleware(async (_ctx, next) => {
  const res = await next();
  const type = res.headers.get('content-type') || '';
  if (!type.includes('text/html')) return res;
  const html = await res.text();
  // Leave <script>, <style> and <textarea> contents untouched.
  const out = html
    .split(/(<(?:script|style|textarea)\b[\s\S]*?<\/(?:script|style|textarea)>)/i)
    .map((part, i) => (i % 2 === 1 ? part : part.replace(HEADING, (_m, tag: string, attrs = '', inner: string) => `<${tag}${attrs}>${wrapCompounds(inner)}</${tag}>`)))
    .join('');
  return new Response(out, { status: res.status, statusText: res.statusText, headers: res.headers });
});
