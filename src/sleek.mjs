// Aurum Sleek — refined fine-line style for premium business software.
// Rules: 24 grid, live area 3–21, stroke 1.25, corner radius 2 (1 on small parts),
// slim proportions, at most two inner details, no blobs or chunky fills.
// `accent` is an optional soft tint (duotone) used for one key shape per icon.

const DOC = '<path d="M14 3.5H7a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8.5z"/><path d="M14 3.5v3a2 2 0 0 0 2 2h3"/>';
const DOC_FILL = '<path d="M14 3.5H7a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8.5z"/>';
const GEAR = 'M10.4 3.9a1.8 1.8 0 0 1 3.2 0l.4.8a1.8 1.8 0 0 0 2.1.9l.9-.3a1.8 1.8 0 0 1 2.2 2.2l-.3.9a1.8 1.8 0 0 0 .9 2.1l.8.4a1.8 1.8 0 0 1 0 3.2l-.8.4a1.8 1.8 0 0 0-.9 2.1l.3.9a1.8 1.8 0 0 1-2.2 2.2l-.9-.3a1.8 1.8 0 0 0-2.1.9l-.4.8a1.8 1.8 0 0 1-3.2 0l-.4-.8a1.8 1.8 0 0 0-2.1-.9l-.9.3a1.8 1.8 0 0 1-2.2-2.2l.3-.9a1.8 1.8 0 0 0-.9-2.1l-.8-.4a1.8 1.8 0 0 1 0-3.2l.8-.4a1.8 1.8 0 0 0 .9-2.1l-.3-.9a1.8 1.8 0 0 1 2.2-2.2l.9.3a1.8 1.8 0 0 0 2.1-.9z';

export const sleek = {
  'dashboard': {
    line: '<rect x="4" y="4" width="6.5" height="8.5" rx="1.75"/><rect x="13.5" y="4" width="6.5" height="4.5" rx="1.75"/><rect x="13.5" y="11.5" width="6.5" height="8.5" rx="1.75"/><rect x="4" y="15.5" width="6.5" height="4.5" rx="1.75"/>',
    accent: '<rect x="4" y="4" width="6.5" height="8.5" rx="1.75"/>' },
  'invoice': {
    line: DOC + '<path d="M8.5 12.5h7M8.5 16h4.5"/>',
    accent: DOC_FILL },
  'bank': {
    line: '<path d="M3.5 9L12 4.5 20.5 9"/><path d="M4.5 10.5h15M6.5 13v4.5M10.5 13v4.5M13.5 13v4.5M17.5 13v4.5M3.5 20h17"/>',
    accent: '<path d="M3.5 9L12 4.5 20.5 9z"/>' },
  'credit-card': {
    line: '<rect x="3" y="5.5" width="18" height="13" rx="2"/><path d="M3 9.5h18M6.5 15h2.5M11 15h1.5"/>',
    accent: '<rect x="3" y="5.5" width="18" height="13" rx="2"/>' },
  'wallet': {
    line: '<rect x="3.5" y="6.5" width="17" height="13" rx="2"/><path d="M17 6.5V5.3a1.3 1.3 0 0 0-1.6-1.3L6 6.5"/><path d="M20.5 11h-3a2 2 0 0 0 0 4h3"/>',
    accent: '<path d="M20.5 11h-3a2 2 0 0 0 0 4h3z"/>' },
  'user': {
    line: '<circle cx="12" cy="8" r="3.5"/><path d="M5.5 19.5c.9-3 3.4-4.8 6.5-4.8s5.6 1.8 6.5 4.8"/>',
    accent: '<circle cx="12" cy="8" r="3.5"/>' },
  'users': {
    line: '<circle cx="9.5" cy="8.5" r="3.2"/><path d="M3.8 19c.8-2.8 3-4.4 5.7-4.4s4.9 1.6 5.7 4.4"/><path d="M15.2 5.4a3 3 0 0 1 0 5.8M17.3 14.8c1.6.6 2.6 2 3 4"/>',
    accent: '<circle cx="9.5" cy="8.5" r="3.2"/>' },
  'mail': {
    line: '<rect x="3" y="5.5" width="18" height="13" rx="2"/><path d="M3.5 7l7.4 5.4a1.9 1.9 0 0 0 2.2 0L20.5 7"/>',
    accent: '<rect x="3" y="5.5" width="18" height="13" rx="2"/>' },
  'chat': {
    line: '<path d="M20 11.5c0 4.1-3.6 7.5-8 7.5-1 0-2-.2-2.9-.5L5 19.8l1.1-3.3C4.8 15.1 4 13.4 4 11.5 4 7.4 7.6 4 12 4s8 3.4 8 7.5z"/><path stroke-width="1.8" d="M8.5 11.5h.01M12 11.5h.01M15.5 11.5h.01"/>',
    accent: '<path d="M20 11.5c0 4.1-3.6 7.5-8 7.5-1 0-2-.2-2.9-.5L5 19.8l1.1-3.3C4.8 15.1 4 13.4 4 11.5 4 7.4 7.6 4 12 4s8 3.4 8 7.5z"/>' },
  'calendar': {
    line: '<rect x="4" y="5.5" width="16" height="14.5" rx="2"/><path d="M4 9.5h16M8.5 3.5V7M15.5 3.5V7"/><rect x="13" y="13" width="3.5" height="3.5" rx="1"/>',
    accent: '<rect x="13" y="13" width="3.5" height="3.5" rx="1"/>' },
  'clock': {
    line: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l2.8 1.8"/>',
    accent: '<circle cx="12" cy="12" r="8.5"/>' },
  'bar-chart': {
    line: '<path d="M4 20h16"/><rect x="5.75" y="12.5" width="2.5" height="4.5" rx="1"/><rect x="10.75" y="7" width="2.5" height="10" rx="1"/><rect x="15.75" y="10" width="2.5" height="7" rx="1"/>',
    accent: '<rect x="10.75" y="7" width="2.5" height="10" rx="1"/>' },
  'pie-chart': {
    line: '<path d="M20 13.2A8 8 0 1 1 10.8 4"/><path d="M14 3.8a7 7 0 0 1 6.2 6.2H14z"/>',
    accent: '<path d="M14 3.8a7 7 0 0 1 6.2 6.2H14z"/>' },
  'report': {
    line: DOC + '<path d="M9 17v-2.5M12 17v-5M15 17v-3.5"/>',
    accent: DOC_FILL },
  'settings': {
    line: `<path d="${GEAR}"/><circle cx="12" cy="12" r="2.75"/>`,
    accent: '<circle cx="12" cy="12" r="2.75"/>' },
  'search': {
    line: '<circle cx="10.75" cy="10.75" r="6.25"/><path d="M19.5 19.5l-4.3-4.3"/>',
    accent: '<circle cx="10.75" cy="10.75" r="6.25"/>' },
};

// Accents for icons whose line drawing had none.
const extraAccent = {
  'trend-up': '<path d="M3 17l6-6 4 4 8-8v13H3z"/>',
  'trend-down': '<path d="M3 7l6 6 4-4 8 8v3H3z"/>',
  'download': '<path d="M4 15.5v3A2.5 2.5 0 0 0 6.5 21h11a2.5 2.5 0 0 0 2.5-2.5v-3z"/>',
  'upload': '<path d="M4 15.5v3A2.5 2.5 0 0 0 6.5 21h11a2.5 2.5 0 0 0 2.5-2.5v-3z"/>',
  'forecast': '<path d="M7.5 15.5l3.5-4 3 2v5H7.5z"/>',
  'barcode': '<rect x="6.5" y="7" width="11" height="10" rx="1"/>',
  'sync': '<circle cx="12" cy="12" r="4.5"/>',
  'checklist': '<rect x="2.5" y="4" width="6" height="15.5" rx="2"/>',
  'transfer': '<circle cx="19.5" cy="8" r="2.5"/><circle cx="4.5" cy="16" r="2.5"/>',
  'exchange': '<circle cx="7" cy="4" r="2.5"/><circle cx="17" cy="20" r="2.5"/>',
  'activity': '<circle cx="12" cy="12" r="6"/>',
  'filter': '<rect x="3.5" y="4.5" width="17" height="3" rx="1.5"/>',
  'paperclip': '<circle cx="15.3" cy="6.4" r="3.3"/>',
  'link': '<circle cx="12" cy="12" r="3.5"/>',
  'cash-flow': '<circle cx="4" cy="5" r="2"/>',
};

// Thin out heavy details from the base line drawing so it matches the 1.25 weight.
const refine = s => s
  .replace(/stroke-width="2"/g, 'stroke-width="1.8"')
  .replace(/stroke-width="4\.3"/g, 'stroke-width="3.6"');

export function sleekFor(icon) {
  if (sleek[icon.name]) return sleek[icon.name];
  return { line: refine(icon.line), accent: icon.accent || extraAccent[icon.name] || '' };
}
