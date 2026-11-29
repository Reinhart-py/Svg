// Aurum Signature — Dashboards & Reports + Documents expansion.
import { helpers } from '../signature.mjs';
const { P, R, C, E, S, O, dots, gem, spark, cham, rosette, star5, L, DOC, FOLD } = helpers;

// small helpers local to this file
const rot = (el, a, cx = 12, cy = 12) => el.replace(/\/>$/, ` transform="rotate(${a} ${cx} ${cy})"/>`);
const ring = (el, w = 0.9) => el.replace(/\/>$/, ` fill="none" stroke-width="${w}"/>`);
// folder pieces (match the base 'folder' drawing)
const FOLDER_BACK = P('M2.5 6A2 2 0 0 1 4.5 4h4.2l2 2.5h8.8a2 2 0 0 1 2 2V10h-19z');
const FOLDER_FRONT = P('M2.5 11h19l-1 8.2A2 2 0 0 1 18.5 21h-13a2 2 0 0 1-2-1.8z');
const DOC_LINES = S('M8 9h4M8 12h6');

const D = 'Dashboards & Reports', F = 'Documents';
export const icons = [
  { name: 'kpi', category: D, tags: 'kpi metric indicator stat performance number', description: 'A stat tile with a headline value and an up marker. Use for key performance indicators.' },
  { name: 'scorecard', category: D, tags: 'scorecard rating evaluation metrics review balanced', description: 'A card of rated rows. Use for scorecards and performance reviews.' },
  { name: 'area-chart', category: D, tags: 'area chart graph stacked trend volume', description: 'Two layered filled areas. Use for area charts and cumulative trends.' },
  { name: 'donut-chart', category: D, tags: 'donut doughnut chart ring share breakdown', description: 'A segmented ring with a gem centre. Use for donut charts and share breakdowns.' },
  { name: 'stacked-bar-chart', category: D, tags: 'stacked bar chart column segments composition', description: 'Columns split into stacked segments. Use for stacked bar charts.' },
  { name: 'horizontal-bar-chart', category: D, tags: 'horizontal bar chart rows compare ranking', description: 'Bars running sideways from an axis. Use for horizontal bar charts.' },
  { name: 'scatter-plot', category: D, tags: 'scatter plot points correlation distribution xy', description: 'Points spread across two axes. Use for scatter plots and correlations.' },
  { name: 'heatmap', category: D, tags: 'heatmap heat grid matrix intensity density', description: 'A grid of cells at different intensities. Use for heatmaps and density views.' },
  { name: 'funnel-chart', category: D, tags: 'funnel chart conversion stages drop-off pipeline', description: 'Stacked bars narrowing downward. Use for conversion funnel charts.' },
  { name: 'waterfall-chart', category: D, tags: 'waterfall chart bridge variance step cumulative', description: 'Floating bars stepping up and down to a total. Use for waterfall or bridge charts.' },
  { name: 'candlestick-chart', category: D, tags: 'candlestick chart ohlc price stock market', description: 'Candles with wicks showing open, close, high and low. Use for price charts.' },
  { name: 'sparkline', category: D, tags: 'sparkline mini trend line inline small', description: 'A slim trend line ending in a highlighted point. Use for inline mini charts.' },
  { name: 'trend-flat', category: D, tags: 'trend flat steady stable unchanged sideways', description: 'A level arrow pointing right. Use when a metric is flat or unchanged.' },
  { name: 'benchmark', category: D, tags: 'benchmark baseline reference target line standard', description: 'Bars measured against a reference line. Use for benchmarks and baselines.' },
  { name: 'milestone', category: D, tags: 'milestone diamond gantt checkpoint project', description: 'A diamond marker on a track. Use for project milestones.' },
  { name: 'goal', category: D, tags: 'goal flag objective aim achievement', description: 'A planted flag. Use for goals and objectives.' },
  { name: 'roadmap', category: D, tags: 'roadmap direction signpost plan strategy', description: 'A signpost with boards pointing both ways. Use for roadmaps and planning.' },
  { name: 'timeline', category: D, tags: 'timeline history events chronology sequence', description: 'Events placed above and below a line. Use for timelines and history.' },
  { name: 'comparison', category: D, tags: 'comparison compare versus side-by-side difference', description: 'Two panels with different values side by side. Use for comparisons.' },
  { name: 'ranking', category: D, tags: 'ranking rank sort order position list', description: 'A sorted list of rows with sort arrows. Use for rankings and ordered lists.' },
  { name: 'leaderboard', category: D, tags: 'leaderboard podium winners top performers star', description: 'A three-step podium crowned with a star. Use for leaderboards and top performers.' },
  { name: 'insight', category: D, tags: 'insight idea lightbulb discovery finding', description: 'A lightbulb with a sparkle. Use for insights and key findings.' },
  { name: 'analytics', category: D, tags: 'analytics analysis magnifier data explore', description: 'A magnifier over a bar chart. Use for analytics and data exploration.' },
  { name: 'pivot-table', category: D, tags: 'pivot table crosstab rows columns summarize', description: 'A table with header row and column blocks. Use for pivot tables.' },
  { name: 'export-csv', category: D, tags: 'export csv download data values file', description: 'A comma-separated data sheet with an outgoing arrow. Use to export as CSV.' },
  { name: 'export-pdf', category: D, tags: 'export pdf download print report file', description: 'A laid-out page with an outgoing arrow. Use to export as PDF.' },
  { name: 'scheduled-report', category: D, tags: 'scheduled report recurring automated clock', description: 'A report sheet with a clock badge. Use for scheduled or recurring reports.' },
  { name: 'real-time', category: D, tags: 'real-time live streaming broadcast now', description: 'A live dot with signal waves. Use for real-time or live data.' },
  { name: 'threshold-alert', category: D, tags: 'threshold alert limit warning breach', description: 'A chart rising past a limit line with a warning badge. Use for threshold alerts.' },
  { name: 'cohort', category: D, tags: 'cohort retention analysis triangle groups', description: 'A stepped retention grid. Use for cohort analysis.' },
  { name: 'map-chart', category: D, tags: 'map chart geographic regions bubble location', description: 'A folded map with sized bubbles. Use for geographic or map charts.' },
  { name: 'radar-chart', category: D, tags: 'radar spider chart web skills profile', description: 'A data shape inside a hexagon web. Use for radar or spider charts.' },
  { name: 'percentage', category: D, tags: 'percentage percent progress ratio rate', description: 'A progress ring around a percent sign. Use for percentages and completion.' },
  { name: 'histogram', category: D, tags: 'histogram distribution frequency bins bell', description: 'Touching bars forming a bell shape. Use for histograms and distributions.' },
  { name: 'summary', category: D, tags: 'summary overview total digest recap', description: 'A sheet of lines closing on a bold total. Use for summaries and overviews.' },
  { name: 'widget', category: D, tags: 'widget tile component module add', description: 'Three tiles and a diamond. Use for dashboard widgets.' },

  { name: 'file-pdf', category: F, tags: 'pdf file document portable print', description: 'A document with a page-layout label. Use for PDF files.' },
  { name: 'spreadsheet-file', category: F, tags: 'spreadsheet file excel sheet grid xlsx', description: 'A document with a grid of cells. Use for spreadsheet files.' },
  { name: 'text-file', category: F, tags: 'text file txt plain writing paragraph', description: 'A document full of paragraph lines. Use for plain text files.' },
  { name: 'file-csv', category: F, tags: 'csv file comma values data export', description: 'A document with a comma-separated values label. Use for CSV files.' },
  { name: 'image-file', category: F, tags: 'image file photo picture jpg png', description: 'A document showing a mountain and sun. Use for image files.' },
  { name: 'zip-file', category: F, tags: 'zip file archive compressed bundle', description: 'A document with a zipper down the middle. Use for compressed zip files.' },
  { name: 'file-lock', category: F, tags: 'file lock secure private protected locked', description: 'A document with a padlock. Use for locked or protected files.' },
  { name: 'file-search', category: F, tags: 'file search find lookup magnifier', description: 'A document with a magnifier. Use to search files.' },
  { name: 'file-share', category: F, tags: 'file share send collaborate network', description: 'A document with a share symbol. Use to share files.' },
  { name: 'file-signed', category: F, tags: 'file signed signature approved executed', description: 'A signed document with a seal. Use for signed or executed files.' },
  { name: 'file-template', category: F, tags: 'file template layout blank placeholder', description: 'A document with placeholder blocks. Use for templates.' },
  { name: 'file-history', category: F, tags: 'file history version revisions restore', description: 'A document with a backwards clock arrow. Use for version history.' },
  { name: 'file-add', category: F, tags: 'file add new create plus', description: 'A document with a plus gem. Use to create or add a file.' },
  { name: 'folder-open', category: F, tags: 'folder open browse directory contents', description: 'An open folder with a page inside. Use for opening or browsing folders.' },
  { name: 'folder-lock', category: F, tags: 'folder lock secure private protected', description: 'A folder with a padlock. Use for locked or private folders.' },
  { name: 'folder-shared', category: F, tags: 'folder shared team users access', description: 'A folder with a person. Use for shared folders.' },
  { name: 'folder-add', category: F, tags: 'folder add new create plus', description: 'A folder with a plus gem. Use to create a folder.' },
  { name: 'binder', category: F, tags: 'binder lever arch file records', description: 'A lever-arch binder with label window and finger hole. Use for binders and records.' },
  { name: 'clipboard-check', category: F, tags: 'clipboard check done approved complete', description: 'A clipboard with a check mark. Use for completed checks or approvals.' },
  { name: 'notebook', category: F, tags: 'notebook journal notes spiral band', description: 'A spiral notebook with an elastic band. Use for notebooks and notes.' },
  { name: 'sticky-note', category: F, tags: 'sticky note memo reminder post-it', description: 'A taped note with a peeling corner. Use for sticky notes and memos.' },
  { name: 'bookmark', category: F, tags: 'bookmark save favourite ribbon mark', description: 'A ribbon bookmark with a gem. Use to bookmark or save items.' },
  { name: 'label-tag', category: F, tags: 'label tag category tagging classify', description: 'A tilted label tag with a hole. Use for labels and categories.' },
  { name: 'received-stamp', category: F, tags: 'received stamp inbound date logged', description: 'A tilted stamp imprint with an inbound arrow. Use to mark items as received.' },
  { name: 'shredder', category: F, tags: 'shredder shred destroy dispose confidential', description: 'A paper shredder cutting a sheet into strips. Use for secure disposal.' },
  { name: 'inbox-tray', category: F, tags: 'inbox tray incoming in-tray documents', description: 'A sheet dropping into a tray. Use for an inbox or in-tray.' },
  { name: 'document-stack', category: F, tags: 'documents stack pile batch multiple', description: 'Three documents stacked in a cascade. Use for batches of documents.' },
  { name: 'cover-letter', category: F, tags: 'cover letter envelope correspondence application', description: 'A letter tucked into an envelope. Use for cover letters and correspondence.' },
  { name: 'manual', category: F, tags: 'manual guide handbook book instructions', description: 'A book with an info mark. Use for manuals and guides.' },
  { name: 'blueprint', category: F, tags: 'blueprint plan drawing architecture floor', description: 'A floor-plan sheet with a roll. Use for blueprints and plans.' },
];

// heatmap cells: f = full, h = small hole, o = ring
const heat = ['ffh', 'hfo', 'ohf'];
const heatCells = [], heatCuts = [];
heat.forEach((row, r) => [...row].forEach((k, c) => {
  const x = 3 + c * 6.5, y = 3 + r * 6.5;
  heatCells.push(R(x, y, 5, 5, 1.2));
  if (k === 'h') heatCuts.push(C(x + 2.5, y + 2.5, 1));
  if (k === 'o') heatCuts.push(R(x + 1.2, y + 1.2, 2.6, 2.6, 1));
}));
const cohortCells = [];
for (let r = 0; r < 4; r++) for (let c = 0; c < 4 - r; c++) cohortCells.push(R(3 + c * 4.6, 3 + r * 4.6, 3.8, 3.8, 1));

export const drawings = {
  // ───── Dashboards & Reports
  'kpi': [L(cham(2.5, 4, 19, 16, 3.5), [S('M6 8.5h4.5', 1.4), S('M6 13h7.5', 3), P('M15.5 14.6l2.5-3.6 2.5 3.6z'), S('M6 17h11', 1)])],
  'scorecard': [L(cham(3.5, 3, 17, 18, 3.5), [S('M7 8h5M7 12.5h5M7 17h5', 1.4), S('M14 6v13', 1), gem(16.8, 8, 1.3), gem(16.8, 12.5, 1.3), gem(16.8, 17, 1.3)])],
  'area-chart': [L(P('M3 20.5V11c3-4.5 5-4.5 8-1.5s5.5 1 10-6.5v17.5z')), L(P('M3 20.5v-4c3-2.5 5-2.5 8-.8s6 .3 10-3.2v8z'))],
  'donut-chart': [L(C(12, 12, 9.5), [C(12, 12, 4.8), S('M12 2.5v4.7M15.68 15.09l3.6 3.01M8.32 15.09l-3.6 3.01', 1.5)]), L(gem(12, 12, 2.2))],
  'stacked-bar-chart': [L([R(3.5, 9, 4, 12.5, 1.3), R(10, 4, 4, 17.5, 1.3), R(16.5, 11, 4, 10.5, 1.3)], S('M3.5 15h4M10 9.5h4M10 15.5h4M16.5 16h4', 1.4))],
  'horizontal-bar-chart': [L([S('M3.5 3v18', 1.8), R(6, 4, 15, 3.8, 1.3), R(6, 10.1, 9.5, 3.8, 1.3), R(6, 16.2, 12.5, 3.8, 1.3)]), L(gem(19, 12, 1.8))],
  'scatter-plot': [L([S('M3.5 3v17.5H21', 1.8), C(8, 15.5, 1.6), C(11, 10.5, 1.6), C(14.5, 14, 1.6), C(16.5, 9, 1.6)]), L(gem(19, 5, 2.2))],
  'heatmap': [L(heatCells, heatCuts)],
  'funnel-chart': [L([R(2.5, 3, 19, 3.4, 1.2), R(4.75, 7.9, 14.5, 3.4, 1.2), R(7, 12.8, 10, 3.4, 1.2), R(9.25, 17.7, 5.5, 3.4, 1.2)])],
  'waterfall-chart': [L([R(2.5, 10, 4, 11.5, 1), R(7.4, 4, 4, 6, 1), R(12.3, 4, 4, 4.5, 1), R(17.2, 8.5, 4, 13, 1)])],
  'candlestick-chart': [L([S('M5.5 5v13M12 2.5v16M18.5 8v13.5', 1.4), R(3.5, 8.5, 4, 6.5, 1), R(10, 5, 4, 9.5, 1), R(16.5, 11, 4, 7, 1)], [R(11.3, 6.5, 1.4, 6.5, 1)])],
  'sparkline': [L([S('M2.5 14.5l3.5-4.5 3.5 3.5 3.5-5.5 3.5 3.5', 1.8), dots([[3, 19.5], [6.5, 19.5], [10, 19.5], [13.5, 19.5], [17, 19.5], [20.5, 19.5]], 1.4)]), L(C(19.5, 9.8, 2.2))],
  'trend-flat': [L([dots([[3.5, 12]], 2.6), S('M7 12h7.5', 2.6), P('M14 7l7 5-7 5z')])],
  'benchmark': [L([R(4, 12, 4.2, 9.5, 1.3), R(10, 5.5, 4.2, 16, 1.3), R(16, 13.5, 4.2, 8, 1.3)]), L([S('M6 9.5h16', 1.4), gem(3.5, 9.5, 1.6)])],
  'milestone': [L(S('M2.5 12h4.5M17 12h4.5', 2)), L(gem(12, 12, 6.5), gem(12, 12, 2.2))],
  'goal': [L([S('M6 21.5V3.5', 2), S('M3 21.5h6', 2), P('M7.5 4h12.5l-3 4 3 4H7.5z')], gem(12.5, 8, 1.5))],
  'roadmap': [L([S('M12 2.5v19', 2.2), S('M8.5 21.5h7', 2)]), L([P('M3.5 4.5h12.5l2.8 2.75L16 10H3.5z'), P('M20.5 11.5H8L5.2 14.25 8 17h12.5z')])],
  'timeline': [L([S('M2.5 12h19', 1.6), S('M6 12V8.5M12 12v3.5M18 12V8.5', 1.4), R(2.5, 3, 7, 5, 1.2), R(8.5, 16, 7, 5, 1.2), R(14.5, 3, 7, 5, 1.2)]), L([C(6, 12, 1.6), gem(12, 12, 2.2), C(18, 12, 1.6)])],
  'comparison': [L([R(2.5, 4, 8.5, 16, 1.8), cham(13, 4, 8.5, 16, 2.5)], [S('M6.75 17V9.5', 2.2), S('M17.25 17v-4', 2.2)])],
  'ranking': [L([R(2.5, 3.5, 15, 4.5, 2.25), R(2.5, 9.75, 12, 4.5, 2.25), R(2.5, 16, 9, 4.5, 2.25)], [C(5.25, 5.75, 1.1), C(5.25, 12, 1.1), C(5.25, 18.25, 1.1), S('M8.5 5.75h6M8.5 12h3.5', 1.2)]),
    L([P('M19.75 3.5l2.25 3h-4.5z'), S('M19.75 7.5v8', 1.4), P('M19.75 19.5l2.25-3h-4.5z')])],
  'leaderboard': [L([R(2.5, 13, 6, 8.5, 1), R(9, 9.5, 6, 12, 1), R(15.5, 15.5, 6, 6, 1)], [dots([[12, 13]], 1.8), dots([[4.5, 16.5], [6.5, 16.5]], 1.6), dots([[16.8, 18.5], [18.5, 18.5], [20.2, 18.5]], 1.4)]), L(star5(12, 5.5, 3.4, 1.5))],
  'insight': [L(P('M12 2.5a7 7 0 0 1 4.2 12.6V17h-8.4v-1.9A7 7 0 0 1 12 2.5z'), spark(12, 9.5, 3.3)), L([R(8.3, 18.6, 7.4, 1.6, 1), R(9.8, 20.6, 4.4, 1.6, 1)])],
  'analytics': [L([C(10, 10, 7.5), S('M15.5 15.5l5.5 5.5', 3)], [O(10, 10, 5.9, 0.8), S('M7 13v-2M10 13V7M13 13v-4', 1.6)])],
  'pivot-table': [L([R(2.5, 2.5, 5, 5, 1.2), R(9, 2.5, 12.5, 5, 1.2), R(2.5, 9, 5, 12.5, 1.2), R(9, 9, 12.5, 12.5, 1.5)],
    [S('M9 15.25h12.5M15.25 9v12.5', 1.2), dots([[12, 5], [18.5, 5], [5, 12], [5, 18.5]], 1.5), gem(5, 5, 1.2)])],
  'export-csv': [L(DOC, [FOLD, S('M8 9.5h1.6M10.7 9.5h1.6M8 12.5h1.6M10.7 12.5h1.6M13.4 12.5h1.6M8 15.5h1.6', 1.4)]),
    L(P('M12.5 16h4v-2.5l4.5 4-4.5 4V19h-4z'))],
  'export-pdf': [L(DOC, [FOLD, R(8, 8.5, 4.5, 3.5, 1), S('M8 14.5h7', 1.2)]),
    L(P('M12.5 16h4v-2.5l4.5 4-4.5 4V19h-4z'))],
  'scheduled-report': [L(DOC, [FOLD, S('M8 9h3.5', 1.4), S('M8.3 16.5v-3M11 16.5v-5', 1.7)]), L(C(17, 17, 4.6), S('M17 14.6v2.4l1.6 1.2', 1.3))],
  'real-time': [L([C(12, 12, 2.8), S('M8.1 8.1a5.5 5.5 0 0 0 0 7.8M15.9 8.1a5.5 5.5 0 0 1 0 7.8', 1.8), S('M5 5a10 10 0 0 0 0 14M19 5a10 10 0 0 1 0 14', 1.8)])],
  'threshold-alert': [L([S('M2.5 18.5l3.5-3 3 2 3-11 3 8.5 3-2 3.5 1.5', 2.2), S('M2.5 10.5h2.5M7 10.5h2.2M14.3 10.5h2.5M19 10.5h2.5', 1.4)]), L(C(18.5, 4.8, 2.9), [S('M18.5 3.3v1.9', 1.2), dots([[18.5, 6.6]], 1.2)])],
  'cohort': [L(cohortCells)],
  'map-chart': [L(P('M2.5 5.5l6-2.5 7 2.5 6-2.5v15.5l-6 2.5-7-2.5-6 2.5z'), [S('M8.5 3v15.5M15.5 5.5V21', 1), C(5.5, 12.5, 1.5), C(12, 10.5, 2.2), C(18.5, 13.5, 1.3)])],
  'radar-chart': [L(P('M12 2.5l8.23 4.75v9.5L12 21.5l-8.23-4.75v-9.5z'), [P('M12 4.2l6.75 3.9v7.8L12 19.8l-6.75-3.9V8.1z')]),
    L(P('M12 6.3l3.9 3.45 1.1 5.15-5 .6-4.3-1 1.5-4.1z'))],
  'percentage': [L([S('M12 2.8a9.2 9.2 0 1 1-9.2 9.2', 2.6), S('M14.6 9.4l-5.2 5.2', 1.6), C(9.4, 9.4, 1.4), C(14.6, 14.6, 1.4)])],
  'histogram': [L(P('M3 21V16H6V11H9V5.5H12V8H15V13H18V17H21V21z'), S('M6 21v-5M9 21V11M12 21V8M15 21v-8M18 21v-4', 0.9))],
  'summary': [L(DOC, [FOLD, gem(8.6, 10, 1.2), gem(8.6, 13.5, 1.2), gem(8.6, 17, 1.2), S('M11 10h5M11 13.5h5M11 17h3', 1.3)])],
  'widget': [L([R(3, 3, 8, 8, 2), R(3, 13, 8, 8, 2), R(13, 13, 8, 8, 2), gem(17, 7, 4.8)])],

  // ───── Documents
  'file-pdf': [L(DOC, [FOLD, S('M8 9h4', 1.4)]), L(R(2.5, 12, 12, 8, 1.6), [R(4.6, 14, 3.4, 4, 1), S('M9.8 14.8h2.8M9.8 17.2h2.8', 1)])],
  'spreadsheet-file': [L(DOC, [FOLD, S('M7.8 10.5h8.4M7.8 14.25h8.4M7.8 18h8.4M7.8 10.5V18M12 10.5V18M16.2 10.5V18', 1.1)])],
  'text-file': [L(DOC, [FOLD, S('M8 9h3M8 12h8M8 15h8M8 18h5', 1.3)])],
  'file-csv': [L(DOC, [FOLD, S('M8 9h4', 1.4)]), L(R(2.5, 12, 12, 8, 1.6), S('M5 14.7h1.6M7.7 14.7h1.6M10.4 14.7h1.6M5 17.3h1.6M7.7 17.3h1.6M10.4 17.3h1.6', 1.3))],
  'image-file': [L(DOC, [FOLD, C(10, 11, 1.5), P('M7.5 18.5l3-4 2 2.5 1.5-1.8 2.5 3.3z')])],
  'zip-file': [L(DOC, [FOLD, S('M10.8 5h1.4M12 7h1.4M10.8 9h1.4M12 11h1.4', 1.2), R(10.3, 13, 3.4, 5, 1), ])],
  'file-lock': [L(DOC, [FOLD, DOC_LINES]), L([R(12.5, 15.5, 9, 6.5, 1.6), S('M14.75 15.5V14a2.25 2.25 0 0 1 4.5 0v1.5', 1.6)], [C(17, 18.5, 1)])],
  'file-search': [L(DOC, [FOLD, DOC_LINES]), L([C(15.5, 15.5, 4), S('M18.5 18.5l3 3', 2.6)], C(15.5, 15.5, 2.2))],
  'file-share': [L(DOC, [FOLD, DOC_LINES]), L([C(19, 13.5, 2), C(13.5, 17, 2), C(19, 20.3, 1.9), S('M19 13.5l-5.5 3.5 5.5 3.3', 1.4)])],
  'file-signed': [L(DOC, [FOLD, S('M8 9h4', 1.4), S('M7.8 15c1-1.6 1.6-2.4 2.2-1.6s.7 1.6 1.5.5', 1.2)]), L(rosette(17.3, 17.3, 4.3, 10), S('M15.6 17.4l1.2 1.2 2.1-2.3', 1.3))],
  'file-template': [L(DOC, [FOLD, R(7.8, 9, 8.4, 4.5, 1), R(7.8, 15, 3.6, 3.5, 1), S('M13 15.6h3.2M13 18h2', 1.1)])],
  'file-history': [L(DOC, [FOLD, S('M8 9h4', 1.4), S('M17 15.2v2.3l1.4 1', 1.3)]), L([S('M13.2 14.6a4.6 4.6 0 1 1-.4 4.6', 1.6), P('M11.4 12.4l.4 3.9 3.6-1.4z')])],
  'file-add': [L(DOC, [FOLD, DOC_LINES]), L(gem(17.5, 17, 4.3), S('M17.5 15.2v3.6M15.7 17h3.6', 1.4))],
  'folder-open': [L(P('M2.5 6A2 2 0 0 1 4.5 4h4.2l2 2.5h7.3a2 2 0 0 1 2 2V10H2.5z')), L(R(5.5, 7.5, 12, 6, 1)),
    L(P('M5.2 11.5h16.3l-3 8.1A2.2 2.2 0 0 1 16.4 21H4a1.5 1.5 0 0 1-1.4-2z'))],
  'folder-lock': [L(FOLDER_BACK), L(FOLDER_FRONT), L([R(13, 15.5, 9, 6.5, 1.6), S('M15.25 15.5V14a2.25 2.25 0 0 1 4.5 0v1.5', 1.6)], [C(17.5, 18.5, 1)])],
  'folder-shared': [L(FOLDER_BACK), L(FOLDER_FRONT), L(C(17.5, 13.5, 2.4)), L(P('M13 21.8a4.5 4.5 0 0 1 9 0z'))],
  'folder-add': [L(FOLDER_BACK), L(FOLDER_FRONT, R(6, 13.5, 6, 2.2, 1)), L(gem(17.5, 17, 4.3), S('M17.5 15.2v3.6M15.7 17h3.6', 1.4))],
  'binder': [L(cham(5, 2.5, 14, 19, 3.5), [S('M8 2.5v19', 1), R(10, 5.5, 6, 5.5, 1), C(13, 16, 1.9)])],
  'clipboard-check': [L(cham(4.5, 4, 15, 17.5, 3.5), S('M8.3 13.8l2.6 2.6 4.8-5.2', 2)), L(R(8.5, 2, 7, 3.8, 1.3), C(12, 3.9, 1))],
  'notebook': [L(cham(6, 2.5, 14.5, 19, 3), [S('M16.5 4v17.5', 1.2), S('M9 8h4.5M9 11h3', 1.2)]), L(S('M3.5 6.5h4M3.5 10.5h4M3.5 14.5h4M3.5 18.5h4', 1.8))],
  'sticky-note': [L(P('M3.5 6.5A1.5 1.5 0 0 1 5 5h14a1.5 1.5 0 0 1 1.5 1.5V15.5L15 21H5a1.5 1.5 0 0 1-1.5-1.5z'), S('M7 11h10M7 14.5h6', 1.4)),
    L(P('M16 21.5v-3.5a1.5 1.5 0 0 1 1.5-1.5h3.8z')), L(R(9, 2.5, 6, 3.2, 1))],
  'bookmark': [L(P('M6 4A1.5 1.5 0 0 1 7.5 2.5h9A1.5 1.5 0 0 1 18 4v17.5l-6-4.5-6 4.5z'), gem(12, 9, 2.2))],
  'label-tag': [L(P('M3 4.5A1.5 1.5 0 0 1 4.5 3h7.4l9.2 9.2a1.5 1.5 0 0 1 0 2.1l-6.8 6.8a1.5 1.5 0 0 1-2.1 0L3 11.9z'), [C(7.5, 7.5, 1.5), S('M11 11.5l4 4', 1.2)])],
  'received-stamp': [L(rot(R(2.5, 6, 19, 12, 2), -10), [rot(ring(R(4.3, 7.8, 15.4, 8.4, 1)), -10), rot(S('M12 9.2v4.2M10 11.6l2 2 2-2', 1.4), -10), rot(S('M8.5 13v1.5h7V13', 1.2), -10)])],
  'shredder': [L([cham(6, 2.5, 12, 6, 2.5), S('M6.5 15v6.5M9.5 15v4.5M12.5 15v6.5M15.5 15v5M18.5 15v3.5', 1.6)]), L(R(2.5, 7.5, 19, 5.5, 1.8), dots([[18.5, 10.25]], 1.6))],
  'inbox-tray': [L(cham(7, 2.5, 10, 10.5, 2.5), S('M9.5 6.5h4M9.5 9h4', 1.2)), L(P('M3 13.5h4.5l1.5 2.5h6l1.5-2.5H21v5.5a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 19z'))],
  'document-stack': [L(cham(9.5, 2, 11.5, 14, 2.5)), L(cham(6.25, 5, 11.5, 14, 2.5)), L(cham(3, 8, 11.5, 14, 2.5), S('M5.8 13h6M5.8 16.5h4', 1.3))],
  'cover-letter': [L(cham(5.5, 2.5, 13, 13, 2.5), S('M8.5 6.5h4M8.5 9.5h7', 1.3)),
    L(P('M2.5 10.5l9.5 6.5 9.5-6.5V19a2 2 0 0 1-2 2h-15a2 2 0 0 1-2-2z'), S('M3.5 20l6.5-4.7M20.5 20L14 15.3', 1))],
  'manual': [L(cham(4.5, 2.5, 15.5, 16, 3), [S('M7.5 2.5v16', 1), dots([[13.5, 7]], 2.2), S('M13.5 10v4.5', 1.9)]), L(P('M4.5 19.8H20v1.7H6a1.5 1.5 0 0 1-1.5-1.5z'))],
  'blueprint': [L(R(6, 3.5, 15.5, 17, 1.5), [S('M9 7h9.5v10H9zM13.5 7v5H18.5M11.5 17v-3', 1.2)]), L(R(2.5, 2.5, 3.8, 19, 1.9), S('M4.4 5v14', 1))],
};
