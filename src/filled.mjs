// Filled style recipes.
// A filled icon is one solid colour built with an SVG mask:
//   base  – shapes painted solid            (default: the icon's duotone accent)
//   keep  – line elements kept as strokes    (default: every element not used elsewhere)
//   cut   – details knocked out of the solid (strokes; closed shapes become holes)
//   over  – objects placed on top with a clear gap around them (badges, heads, lids)
//   ocut  – details knocked out of the `over` objects
// Numbers refer to the element index in the icon's `line` drawing; strings are raw SVG.
// 'A' in base means "the duotone accent".

const CALRECT = '<rect x="3.5" y="5" width="17" height="15.5" rx="2"/>';
const RINGS = '<path d="M8 3v4M16 3v4"/>';
const HEADER = '<path d="M3.5 9.5h17"/>';
const DOCBODY = '<path d="M14 3H6.5A1.5 1.5 0 0 0 5 4.5v15A1.5 1.5 0 0 0 6.5 21h11a1.5 1.5 0 0 0 1.5-1.5V8z"/>';
const ring = (cx, cy, r) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none"/>`;

export const filled = {
  // Accounting & Ledger
  'ledger': { cut: [2] },
  'journal-entry': { cut: [1], over: [2] },
  'chart-of-accounts': { base: [0, 1, 2] },
  'balance-scale': {},
  'profit-loss': { cut: [1, 2] },
  'reconcile': { cut: [4] },
  'audit': { base: [DOCBODY], cut: [1], over: [2, 3] },
  'close-period': { base: [CALRECT], drop: [0, 1], keep: [RINGS], cut: [HEADER], over: [2, 3] },
  'trial-balance': { base: [0], cut: [1] },
  'double-entry': { base: ['<rect x="3.5" y="7.5" width="17" height="13" rx="2"/>'], drop: [0], keep: ['<path d="M8 3.5h8"/>'], cut: ['<path d="M12 7.5v13"/>', 1] },
  'calculator': { base: [0], cut: [1, 2] },
  'coins-stack': { base: [0, 1, 2, 3], cut: ['<path d="M5 6c0 1.66 3.13 3 7 3s7-1.34 7-3M5 10c0 1.66 3.13 3 7 3s7-1.34 7-3M5 14c0 1.66 3.13 3 7 3s7-1.34 7-3"/>'] },

  // Invoices & Payments
  'invoice': { cut: [1, 2] },
  'receipt': { cut: [1] },
  'estimate': { base: [0], cut: [2], over: [1] },
  'credit-note': { base: [DOCBODY], cut: [1], over: [2], ocut: [3] },
  'recurring-bill': { base: [DOCBODY], cut: [1], over: ['<circle cx="17.5" cy="17.5" r="3.5"/>'], ocut: [2] },
  'overdue': { base: [DOCBODY], cut: [1], over: [2], ocut: [3] },
  'credit-card': { base: [0], cut: [1] },
  'cash': { base: [0], cut: [1, 2] },
  'payment-received': { base: ['<rect x="2" y="5" width="19" height="14" rx="2.5"/>'], cut: [1], over: [2], ocut: [3] },
  'refund': { cut: [2] },
  'wallet': { base: ['<path d="M3 6a2 2 0 0 1 2-2h12.5A1.5 1.5 0 0 1 19 5.5V8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>'], cut: [1, '<path d="M5 8h14"/>'] },
  'price-tag': { cut: [1] },

  // Banking & Finance
  'bank': {},
  'transfer': {},
  'coins': { base: ['<circle cx="15.5" cy="15.5" r="5.5"/>'], drop: [1], over: [0] },
  'cash-flow': {},
  'vault': { base: [0], cut: [ring(12, 11.5, 3.5), 2] },
  'interest-rate': { base: [0], cut: [1, 2, 3] },
  'growth': {},
  'exchange': {},
  'cheque': { base: [0], cut: [1, 2] },

  // Tax & Compliance
  'tax': { cut: [1, 2, 3, 4] },
  'approval-stamp': { base: [0, 1, 2] },
  'shield-check': { cut: [1] },
  'calendar-check': { base: [CALRECT], drop: [0, 1], keep: [RINGS], cut: [HEADER, 2] },
  'certificate': { base: ['<rect x="3" y="4" width="18" height="12" rx="2"/>'], drop: [0], cut: [1], over: [2, 3] },
  'checklist': {},

  // CRM & Sales
  'user': { base: [1], over: [0] },
  'users': { base: [1, 2, 3], over: [0] },
  'add-contact': { base: [1], over: [0] },
  'building': { base: [0, 1], cut: [3] },
  'funnel': {},
  'briefcase': { base: [0], cut: [2, 3] },
  'pipeline': { base: [0, 1, 2] },
  'phone': {},
  'mail': { base: [0], cut: [1] },
  'chat': { cut: [1] },
  'video-call': { over: [1] },
  'note': { base: [0], cut: [1, 2] },
  'task': { cut: [1] },
  'star': {},
  'crown': {},
  'contact-card': { base: [0], cut: [1, 2, 3] },
  'map-pin': { cut: [1] },

  // Dashboards & Reports
  'dashboard': { base: [0, 1, 2, 3] },
  'bar-chart': { base: [1, 2, 3] },
  'line-chart': {},
  'pie-chart': { base: ['A', '<path d="M20 14.5A8.5 8.5 0 1 1 9.5 4L11.5 12.5z"/>'] },
  'trend-up': {},
  'trend-down': {},
  'gauge': { cut: [1, 2] },
  'forecast': {},
  'report': { cut: [1, 2] },
  'target': { base: [0], drop: [1, 2], cut: [ring(12, 12, 6), ring(12, 12, 2.5)] },
  'activity': {},
  'table': { base: [0], cut: [1] },
  'filter': {},
  'download': {},
  'upload': {},

  // Documents
  'document': { cut: [1, 2] },
  'folder': { cut: [1] },
  'contract': { cut: [1, 2, 3] },
  'fountain-pen': { cut: [1, 2] },
  'paperclip': {},
  'archive': { base: [1], over: [0], cut: [2] },
  'scan': { cut: [1], keep: ['<path d="M3.5 12h2M18.5 12h2"/>'] },
  'copy': {},
  'printer': { over: [2] },

  // HR & Payroll
  'employee-badge': { base: [0], cut: [1, 2, 3] },
  'payslip': { cut: [1] },
  'timesheet': { base: [CALRECT], drop: [0, 1], keep: [RINGS], cut: [HEADER], over: [2], ocut: [3] },
  'clock': { cut: [1] },
  'umbrella': {},
  'user-check': { base: [1], over: [0] },
  'payroll': { base: [1], over: [0, 2], ocut: [3] },
  'award': { base: [1], over: [0], ocut: [ring(12, 9, 3)] },

  // Inventory
  'package': { base: [0], cut: [1, 2] },
  'warehouse': { base: ['<path d="M3 21V9l9-5.5L21 9v12z"/>'], drop: [0, 1, 2], cut: ['<rect x="7" y="13" width="10" height="8"/>'], over: ['<path d="M8.5 16.5h7"/>'] },
  'truck': { base: ['A', '<path d="M14 9h3.6a1.5 1.5 0 0 1 1.1.5l2.4 2.6a1.5 1.5 0 0 1 .4 1v1.4A1.5 1.5 0 0 1 20 16h-6z"/>'], over: [2, 3] },
  'cart': {},
  'barcode': {},
  'layers': {},

  // System & App
  'settings': { base: [0], cut: [1] },
  'sliders': {},
  'lock': { base: [0], cut: [2] },
  'key': { cut: ['<circle cx="8" cy="15" r="1.5"/>'] },
  'bell': {},
  'search': { cut: ['<path d="M7.5 10a3 3 0 0 1 2.5-2.5"/>'] },
  'sync': {},
  'link': {},
  'plug': {},
  'cloud': {},
  'home': { cut: ['<path d="M10.5 20.5v-6h3v6z"/>'] },
  'calendar': { base: [CALRECT], drop: [0, 1], keep: [RINGS], cut: [HEADER, 2] },
  'pencil': { cut: [1] },
  'trash': { cut: [2] },
  'globe': { base: [0], drop: [2], cut: [1, '<path d="M12 3a14 14 0 0 1 0 18 14 14 0 0 1 0-18z" fill="none"/>'] },
  'check-circle': { cut: [1] },
  'plus-circle': { cut: [1] },
  'info': { cut: [1, 2] },
  'help': { cut: [1, 2] },
  'alert': { cut: [1, 2] },
  'diamond': { base: [0], cut: [1] },
};

// ---------- builder ----------
const ELEMENT_RE = /<g[^>]*>.*?<\/g>|<[a-z]+[^>]*\/>/g;
const isClosed = el =>
  !/fill="none"/.test(el) && (/^<(rect|circle|ellipse)/.test(el) || /^<path[^>]*d="[^"]*[zZ]"/.test(el));

export function buildFilled(icon, id) {
  const spec = filled[icon.name];
  if (!spec) throw new Error('No filled recipe for ' + icon.name);
  const els = icon.line.match(ELEMENT_RE);
  if (els.join('') !== icon.line) throw new Error('Could not parse elements of ' + icon.name);
  const used = new Set([...(spec.base || []), ...(spec.cut || []), ...(spec.drop || []), ...(spec.over || []), ...(spec.ocut || [])].filter(n => typeof n === 'number'));
  const pick = list => (list || []).map(x => (x === 'A' ? icon.accent : typeof x === 'number' ? els[x] : x)).join('');
  const split = list => {
    const items = (list || []).map(x => (typeof x === 'number' ? els[x] : x));
    return { closed: items.filter(isClosed).join(''), open: items.filter(e => !isClosed(e)).join('') };
  };
  const base = spec.base ? pick(spec.base) : icon.accent;
  const keep = els.filter((_, k) => !used.has(k)).join('') + pick(spec.keep);
  const cut = split(spec.cut), over = split(spec.over), ocut = split(spec.ocut);
  const W = '#fff', K = '#000';
  let m = '';
  if (base) m += `<g fill="${W}" stroke="${W}">${base}</g>`;
  if (keep) m += `<g stroke="${W}" stroke-width="2">${keep}</g>`;
  if (cut.closed) m += `<g fill="${K}" stroke="${K}">${cut.closed}</g>`;
  if (cut.open) m += `<g stroke="${K}">${cut.open}</g>`;
  if (over.closed || over.open) {
    m += `<g fill="${K}" stroke="${K}" stroke-width="4.5">${over.closed}</g><g stroke="${K}" stroke-width="4.5">${over.open}</g>`;
    m += `<g fill="${W}" stroke="${W}">${over.closed}</g><g stroke="${W}" stroke-width="2">${over.open}</g>`;
  }
  if (ocut.closed) m += `<g fill="${K}" stroke="${K}">${ocut.closed}</g>`;
  if (ocut.open) m += `<g stroke="${K}">${ocut.open}</g>`;
  return `<mask id="${id}" maskUnits="userSpaceOnUse" x="-1" y="-1" width="26" height="26">${m}</mask>` +
    `<rect x="-1" y="-1" width="26" height="26" fill="currentColor" stroke="none" mask="url(#${id})"/>`;
}
