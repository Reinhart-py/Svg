// Aurum Signature — CRM & Sales and Communication additions.
import { helpers } from '../signature.mjs';
const { n, P, R, C, E, S, O, dots, gem, spark, cham, rosette, star5, starFacets, L, DOC, FOLD, CAL, RINGS, HEADER, DOLLAR } = helpers;

// scale + move an SVG path (absolute and relative commands)
function tf(d, s, dx, dy) {
  const toks = d.match(/[a-zA-Z]|-?\d*\.?\d+/g);
  const cnt = { M: 2, L: 2, H: 1, V: 1, C: 6, S: 4, Q: 4, T: 2, A: 7, Z: 0 };
  let out = '', cmd, i = 0;
  while (i < toks.length) {
    if (/[a-zA-Z]/.test(toks[i])) { cmd = toks[i++]; out += cmd; if (/z/i.test(cmd)) continue; }
    const U = cmd.toUpperCase(), abs = cmd === U, k = cnt[U];
    const a = toks.slice(i, i + k).map(Number); i += k;
    let r;
    if (U === 'A') r = [a[0] * s, a[1] * s, a[2], a[3], a[4], abs ? a[5] * s + dx : a[5] * s, abs ? a[6] * s + dy : a[6] * s];
    else if (U === 'H') r = [abs ? a[0] * s + dx : a[0] * s];
    else if (U === 'V') r = [abs ? a[0] * s + dy : a[0] * s];
    else r = a.map((v, j) => abs ? v * s + (j % 2 ? dy : dx) : v * s);
    out += r.map(n).join(' ') + ' ';
  }
  return out.trim();
}
// arc segment (degrees, 0 = right, clockwise) as an open stroke
const arc = (cx, cy, r, a0, a1, w) => {
  const p = a => [n(cx + r * Math.cos(a * Math.PI / 180)), n(cy + r * Math.sin(a * Math.PI / 180))];
  const [x0, y0] = p(a0), [x1, y1] = p(a1);
  return S(`M${x0} ${y0}A${r} ${r} 0 ${a1 - a0 > 180 ? 1 : 0} 1 ${x1} ${y1}`, w);
};
const dotted = (d, w = 2, gap = 3.2) => `<path d="${d}" stroke-width="${w}" stroke-dasharray="0.01 ${gap}"/>`;

const PHONE = 'M5 3.5h3l1.5 4-2 1.5a11 11 0 0 0 7.5 7.5l1.5-2 4 1.5v3a2 2 0 0 1-2 2A16 16 0 0 1 3 5.5a2 2 0 0 1 2-2z';
// speech bubbles
const BUBBLE = 'M5 3h14a2.5 2.5 0 0 1 2.5 2.5v9A2.5 2.5 0 0 1 19 17H10.5l-5 4v-4H5a2.5 2.5 0 0 1-2.5-2.5v-9A2.5 2.5 0 0 1 5 3z';
const BUBBLE_CHAM = 'M5 3h12L21.5 7.5v7A2.5 2.5 0 0 1 19 17H10.5l-5 4v-4H5a2.5 2.5 0 0 1-2.5-2.5v-9A2.5 2.5 0 0 1 5 3z';
const BUBBLE_ROUND = 'M12 2.5c4.9 0 9 3.4 9 7.8s-4.1 7.8-9 7.8c-1.1 0-2.1-.2-3.1-.5L3.5 20.5l1.6-4.3C3.8 14.8 3 12.6 3 10.3 3 5.9 7.1 2.5 12 2.5z';
// person (head + suited body), left-aligned version used with a badge
const HEAD = C(10, 7.5, 4);
const BODY = P('M2.5 21.5a7.5 7.5 0 0 1 15 0z');
const LAPEL = S('M8.3 15l1.7 2.6 1.7-2.6', 1.3);

export const icons = [
  // ───── CRM & Sales
  { name: 'lead', category: 'CRM & Sales', tags: 'lead magnet attract generation new prospect', description: 'Magnet drawing in a gem. Use for new leads and lead generation.' },
  { name: 'prospect', category: 'CRM & Sales', tags: 'prospect binoculars scout search potential customer', description: 'Binoculars. Use for prospects and prospecting new customers.' },
  { name: 'opportunity', category: 'CRM & Sales', tags: 'opportunity door open chance potential deal', description: 'Open door with a sparkle. Use for sales opportunities.' },
  { name: 'deal-won', category: 'CRM & Sales', tags: 'deal won trophy win closed success', description: 'Trophy cup with a star. Use for won or closed-won deals.' },
  { name: 'deal-lost', category: 'CRM & Sales', tags: 'deal lost torn contract cancelled closed', description: 'Contract torn in two. Use for lost or cancelled deals.' },
  { name: 'handshake', category: 'CRM & Sales', tags: 'handshake agreement partnership deal greet', description: 'Two clasped hands. Use for agreements, partners and closed deals.' },
  { name: 'sales-quota', category: 'CRM & Sales', tags: 'sales quota goal progress thermometer level', description: 'Goal thermometer filling up. Use for sales quota progress.' },
  { name: 'commission', category: 'CRM & Sales', tags: 'commission percent payout bonus earnings hand coin', description: 'Hand receiving a percentage coin. Use for sales commissions.' },
  { name: 'sales-rep', category: 'CRM & Sales', tags: 'sales rep representative salesperson agent briefcase', description: 'Person in a tie with a briefcase. Use for sales representatives.' },
  { name: 'territory', category: 'CRM & Sales', tags: 'territory region map area pin zone', description: 'Folded map with a pin. Use for sales territories and regions.' },
  { name: 'campaign', category: 'CRM & Sales', tags: 'campaign launch rocket marketing start', description: 'Rocket taking off. Use for marketing campaigns and launches.' },
  { name: 'audience-segment', category: 'CRM & Sales', tags: 'audience segment group overlap venn target', description: 'Two overlapping circles with the shared part highlighted. Use for audience segments.' },
  { name: 'customer-journey', category: 'CRM & Sales', tags: 'customer journey path route flow steps', description: 'Dotted path winding from a start point to a flag. Use for customer journeys.' },
  { name: 'follow-up', category: 'CRM & Sales', tags: 'follow up reminder again conversation repeat', description: 'Speech bubble with a circular arrow. Use for follow-ups.' },
  { name: 'call-log', category: 'CRM & Sales', tags: 'call log history phone calls list record', description: 'Phone handset in front of a list. Use for call logs and call history.' },
  { name: 'meeting', category: 'CRM & Sales', tags: 'meeting people table team discussion', description: 'Three people seated at a table. Use for meetings.' },
  { name: 'appointment', category: 'CRM & Sales', tags: 'appointment booking date calendar scheduled', description: 'Calendar with one date circled. Use for appointments and bookings.' },
  { name: 'product-demo', category: 'CRM & Sales', tags: 'product demo presentation play screen showcase', description: 'Presentation screen with a play button. Use for product demos.' },
  { name: 'proposal', category: 'CRM & Sales', tags: 'proposal scroll offer quote pitch', description: 'Unrolled scroll with text. Use for sales proposals.' },
  { name: 'renewal', category: 'CRM & Sales', tags: 'renewal renew contract cycle extend', description: 'Document inside a circular arrow. Use for contract renewals.' },
  { name: 'subscription', category: 'CRM & Sales', tags: 'subscription recurring plan monthly calendar repeat', description: 'Calendar with a repeat arrow. Use for subscriptions and recurring plans.' },
  { name: 'churn', category: 'CRM & Sales', tags: 'churn leaky bucket loss attrition cancel', description: 'Leaking bucket. Use for customer churn and attrition.' },
  { name: 'retention', category: 'CRM & Sales', tags: 'retention anchor keep loyal hold', description: 'Anchor. Use for customer retention.' },
  { name: 'feedback', category: 'CRM & Sales', tags: 'feedback smile comment opinion satisfaction', description: 'Speech bubble with a smile. Use for customer feedback.' },
  { name: 'review', category: 'CRM & Sales', tags: 'review clipboard star evaluate assessment', description: 'Clipboard with a star. Use for reviews and evaluations.' },
  { name: 'rating', category: 'CRM & Sales', tags: 'rating stars score rank quality', description: 'Three stars. Use for ratings and star scores.' },
  { name: 'nps-score', category: 'CRM & Sales', tags: 'nps net promoter score meter loyalty', description: 'Three-band score meter with a needle. Use for Net Promoter Score.' },
  { name: 'survey', category: 'CRM & Sales', tags: 'survey form questionnaire poll options', description: 'Form with radio-button answers. Use for surveys and questionnaires.' },
  { name: 'testimonial', category: 'CRM & Sales', tags: 'testimonial quote endorsement praise customer', description: 'Speech bubble with quotation marks. Use for testimonials and quotes.' },
  { name: 'support-ticket', category: 'CRM & Sales', tags: 'support ticket helpdesk issue case', description: 'Ticket stub with a perforated edge. Use for support tickets.' },
  { name: 'live-chat', category: 'CRM & Sales', tags: 'live chat online typing support message', description: 'Speech bubble with typing dots and an online light. Use for live chat.' },
  { name: 'referral', category: 'CRM & Sales', tags: 'referral refer recommend friend invite', description: 'One person passing an arrow to another. Use for referrals.' },
  { name: 'vip-customer', category: 'CRM & Sales', tags: 'vip customer premium crown important', description: 'Person wearing a crown. Use for VIP or premium customers.' },
  { name: 'birthday', category: 'CRM & Sales', tags: 'birthday cake candle celebration anniversary', description: 'Layered cake with a candle. Use for customer birthdays and anniversaries.' },
  { name: 'loyalty-card', category: 'CRM & Sales', tags: 'loyalty card stamp punch rewards points', description: 'Punch card with stamped holes. Use for loyalty programmes and rewards.' },
  { name: 'customer-profile', category: 'CRM & Sales', tags: 'customer profile avatar account person', description: 'Round avatar with a person. Use for customer profiles.' },
  { name: 'account-manager', category: 'CRM & Sales', tags: 'account manager owner person shield dedicated', description: 'Person with a shield badge. Use for account managers and owners.' },
  { name: 'sales-target', category: 'CRM & Sales', tags: 'sales target goal peak summit flag', description: 'Flag on a mountain peak. Use for sales targets and goals.' },
  { name: 'upsell', category: 'CRM & Sales', tags: 'upsell upgrade premium step tier', description: 'Stairs leading up to a gem. Use for upsells and upgrades.' },
  { name: 'cross-sell', category: 'CRM & Sales', tags: 'cross sell bundle related products recommend', description: 'Arrow linking two products. Use for cross-selling related items.' },
  // ───── Communication
  { name: 'phone-incoming', category: 'Communication', tags: 'phone incoming call receive inbound', description: 'Phone handset with an inward arrow. Use for incoming calls.' },
  { name: 'phone-outgoing', category: 'Communication', tags: 'phone outgoing call dial outbound', description: 'Phone handset with an outward arrow. Use for outgoing calls.' },
  { name: 'voicemail', category: 'Communication', tags: 'voicemail message voice recording tape', description: 'Voicemail tape symbol. Use for voicemail messages.' },
  { name: 'sms', category: 'Communication', tags: 'sms text message mobile phone', description: 'Mobile phone with a message bubble. Use for SMS and text messages.' },
  { name: 'megaphone', category: 'Communication', tags: 'megaphone loudspeaker promote shout marketing', description: 'Hand-held megaphone. Use for promotion and loud messages.' },
  { name: 'announcement', category: 'Communication', tags: 'announcement notice board pinned news', description: 'Pinned notice with an exclamation mark. Use for announcements.' },
  { name: 'bell-ring', category: 'Communication', tags: 'bell ringing notification alert reminder', description: 'Ringing bell. Use for active notifications and alerts.' },
  { name: 'at-sign', category: 'Communication', tags: 'at sign email address symbol', description: 'At sign. Use for email addresses and handles.' },
  { name: 'send', category: 'Communication', tags: 'send submit message arrow deliver', description: 'Send arrow. Use for send buttons.' },
  { name: 'paper-plane', category: 'Communication', tags: 'paper plane sent message fly dispatch', description: 'Folded paper plane in flight. Use for sent messages and dispatch.' },
  { name: 'reply', category: 'Communication', tags: 'reply respond answer back arrow', description: 'Arrow curving back. Use for replying to a message.' },
  { name: 'forward', category: 'Communication', tags: 'forward pass on share arrow message', description: 'Arrow curving forward. Use for forwarding a message.' },
  { name: 'inbox', category: 'Communication', tags: 'inbox received mail tray incoming', description: 'Tray with an arrow coming in. Use for the inbox.' },
  { name: 'outbox', category: 'Communication', tags: 'outbox sent mail tray outgoing', description: 'Tray with an arrow going out. Use for the outbox.' },
  { name: 'newsletter', category: 'Communication', tags: 'newsletter news paper bulletin digest', description: 'Newspaper with columns and a picture. Use for newsletters.' },
  { name: 'address-book', category: 'Communication', tags: 'address book contacts directory people', description: 'Book with index tabs and a person. Use for the address book.' },
  { name: 'video-meeting', category: 'Communication', tags: 'video meeting conference laptop call participants', description: 'Laptop showing two participants. Use for video meetings.' },
  { name: 'microphone', category: 'Communication', tags: 'microphone mic voice audio record', description: 'Microphone on a stand. Use for voice and audio recording.' },
  { name: 'speaker', category: 'Communication', tags: 'speaker audio sound volume loudspeaker', description: 'Speaker cabinet. Use for audio output and sound.' },
  { name: 'comment', category: 'Communication', tags: 'comment message note remark bubble', description: 'Speech bubble with text lines. Use for comments.' },
  { name: 'mention', category: 'Communication', tags: 'mention at tag notify bubble', description: 'Speech bubble with an at sign. Use for mentions.' },
  { name: 'email-open', category: 'Communication', tags: 'email open read letter envelope', description: 'Open envelope with a letter. Use for read or opened emails.' },
  { name: 'broadcast', category: 'Communication', tags: 'broadcast radio tower signal transmit', description: 'Radio tower sending waves. Use for broadcasts and mass messages.' },
  { name: 'translate', category: 'Communication', tags: 'translate language localize multilingual', description: 'Two speech bubbles in different scripts. Use for translation and languages.' },
];

export const drawings = {
  // ───── CRM & Sales
  'lead': [L([S('M6 5v8a6 6 0 0 0 12 0V5', 4), gem(12, 8, 2.4)], [S('M3.5 8.5h5M15.5 8.5h5', 1.2)])],
  'prospect': [L([R(3, 4, 6.5, 8.5, 1.5), R(14.5, 4, 6.5, 8.5, 1.5), C(6.5, 15.5, 4.6), C(17.5, 15.5, 4.6), R(9.5, 8, 5, 6, 1)],
    [C(6.5, 15.5, 2.4), C(17.5, 15.5, 2.4), S('M3 8h6.5M14.5 8h6.5', 1)])],
  'opportunity': [L(cham(3, 2.5, 12, 19, 3), R(5.3, 5, 7.4, 17, 0.6)),
    L(P('M12.5 5.2L20 3v19l-7.5-1z'), C(14.6, 13, 1)), L(spark(8.9, 11, 2.8))],
  'deal-won': [L([P('M7 3h10v5.5a5 5 0 0 1-10 0z'), S('M7 5H4.5v1.2a3.8 3.8 0 0 0 3.8 3.8M17 5h2.5v1.2a3.8 3.8 0 0 1-3.8 3.8', 1.6), R(11, 13, 2, 4, 0.4), R(7, 17, 10, 4.5, 1.2)],
    [star5(12, 7.6, 2.6, 1.1), S('M9.5 19.2h5', 1)])],
  'deal-lost': [L([P('M5 4.5A1.5 1.5 0 0 1 6.5 3H12.5L11 7l2 3.5-2 3.5 2 3.5-1.5 3.5H6.5A1.5 1.5 0 0 1 5 19.5z'),
    P('M14.8 3.5H16.5L20 7V20a1.5 1.5 0 0 1-1.5 1.5H13.8l1.5-3.5-2-3.5 2-3.5-2-3.5z')],
    [S('M7.5 8.5h1.5M7.5 12h2', 1.4), S('M16.5 15h1.5M16.2 18.5h1.8', 1.4)])],
  'handshake': [L([R(1.5, 6, 3.5, 10, 1), R(19, 6, 3.5, 10, 1)]),
    L(P('M6.5 7.3h2.8l7 6a1.5 1.5 0 0 1-1.9 2.2 1.5 1.5 0 0 1-2 2.1 1.5 1.5 0 0 1-2.1 1.7L6.5 15.6z')),
    L(P('M17.5 7h-4.2l-5 3.9a1.5 1.5 0 0 0 1.8 2.4l3.1-2 4.3 3.6z'))],
  'sales-quota': [L([R(9, 2.5, 6, 13, 3), C(12, 17.5, 4.5), S('M17.8 5.5h2.7M17.8 9h1.8M17.8 12.5h2.7', 1.6)], [S('M12 5.5V9', 1.6), gem(12, 17.5, 1.5)])],
  'commission': [L([R(2, 14, 2.6, 7.8, 0.8), P('M6 14.5h3c1 0 1.9.3 2.7.8l1 .7h2.8a1.5 1.5 0 0 1 1.3.8l3.5-1.6a1.5 1.5 0 0 1 1.6 2.5l-5.5 3.7a3 3 0 0 1-1.7.6H6z')], S('M11.3 18.7h4.3', 1)),
    L(C(13.5, 7.5, 5), [S('M15.6 5.4l-4.2 4.2', 1.3), C(11.6, 5.6, 1), C(15.4, 9.4, 1)])],
  'sales-rep': [L(HEAD), L(BODY, P('M9.2 14.3h1.6l-.3 1.2.9 4.2L10 21l-1.4-1.3.9-4.2z')),
    L([R(14, 15, 8, 6.2, 1.3), S('M16.3 15v-1.2a.8.8 0 0 1 .8-.8h2.8a.8.8 0 0 1 .8.8V15', 1.2)], S('M14 17.8h8', 1))],
  'territory': [L(P('M2.5 6.5l6-2.5 7 2.5 6-2.5v13.5l-6 2.5-7-2.5-6 2.5z'), S('M8.5 4v13.5M15.5 6.5V20', 1.2)),
    L(P('M19 9.5c0 3.2-3.5 6.5-3.5 6.5S12 12.7 12 9.5a3.5 3.5 0 0 1 7 0z'), C(15.5, 9.5, 1.2))],
  'campaign': [L([P('M12 2c3.2 2.3 4.5 5.8 4.5 9.5V16h-9v-4.5C7.5 7.8 8.8 4.3 12 2z'), P('M7.5 11L4 14.5V19l3.5-1.8z'), P('M16.5 11l3.5 3.5V19l-3.5-1.8z')], [C(12, 8.5, 1.8)]),
    L(P('M9.8 17.5h4.4L12 22z'))],
  'audience-segment': [L([O(8.8, 12, 6.2, 2), O(15.2, 12, 6.2, 2)]), L(P('M12 6.69A6.2 6.2 0 0 1 12 17.31A6.2 6.2 0 0 1 12 6.69z'))],
  'customer-journey': [L([C(5, 19, 2.6), dotted('M8.3 19h6.2a3.25 3.25 0 0 0 0-6.5h-5a3.25 3.25 0 0 1 0-6.5h3'), S('M16.5 3v8.5', 1.8), P('M16.5 2.5h5l-1.5 2 1.5 2h-5z')], C(5, 19, 1))],
  'follow-up': [L(P(BUBBLE), [S('M15.5 10a3.5 3.5 0 1 1-1-2.5', 1.6), P('M15.8 5.6v3.2h-3.2z')])],
  'call-log': [L(cham(8, 3, 13.5, 18, 3), S('M11.5 7.5h5M11.5 11h6.5M15 14.5h3.5M16 18h2.5', 1.4)),
    L(P(tf(PHONE, 0.55, 0.35, 9.6)))],
  'meeting': [L([C(5, 9, 2.4), P('M1.5 17.5v-1a3.5 3.5 0 0 1 7 0v1z'), C(19, 9, 2.4), P('M15.5 17.5v-1a3.5 3.5 0 0 1 7 0v1z')]),
    L([C(12, 6.5, 3), P('M7.5 17v-1.5a4.5 4.5 0 0 1 9 0V17z')]),
    L([R(2, 16.5, 20, 2.6, 1), R(4.5, 19, 1.8, 2.5, 0.4), R(17.7, 19, 1.8, 2.5, 0.4)])],
  'appointment': [L(CAL, [HEADER, O(12, 15.2, 3.3, 1.3), gem(12, 15.2, 1.3)]), L(RINGS)],
  'product-demo': [L([cham(2.5, 3, 19, 12.5, 3), S('M12 15.5v3', 1.8), S('M7.5 21.5l4.5-3 4.5 3', 1.8)], P('M10.3 6.3v6.4l5.2-3.2z'))],
  'proposal': [L(R(5.5, 5, 13, 14, 0.5), S('M8.5 9.5h7M8.5 12.5h7M8.5 15.5h4', 1.3)),
    L([R(3.5, 2.5, 17, 4, 2), R(3.5, 17.5, 17, 4, 2)], [C(5.5, 4.5, 1), C(18.5, 19.5, 1)])],
  'renewal': [L([S('M19.5 12a7.5 7.5 0 1 1-2.2-5.3', 2.2), P('M20 3.5V9h-5.5z')]), L(cham(9, 8, 6, 8, 2, 0.8), S('M10.8 12.5h2.4', 1))],
  'subscription': [L(CAL, [HEADER, S('M15 15a3 3 0 1 1-.9-2.1', 1.4), P('M15.4 11.2v2.8h-2.8z')]), L(RINGS)],
  'churn': [L([P('M4 6.5h16l-1.7 9.6a2 2 0 0 1-2 1.7H7.7a2 2 0 0 1-2-1.7z'), S('M4.5 6.5C4.5 3.5 8 2 12 2s7.5 1.5 7.5 4.5', 1.6)], [S('M4.6 9.5h14.8', 1.2), S('M12 14.5v3.3', 1)]),
    L(P('M12 18.3c1 1.3 1.7 2.2 1.7 2.9a1.7 1.7 0 0 1-3.4 0c0-.7.7-1.6 1.7-2.9z'))],
  'retention': [L([O(12, 4.5, 2, 1.8), S('M12 6.5V20', 2.2), S('M8 9.5h8', 2), S('M4.5 13a7.5 7.5 0 0 0 15 0', 2.2), P('M4.5 10.8l2.2 3.4H2.3z'), P('M19.5 10.8l2.2 3.4h-4.4z')])],
  'feedback': [L(P(BUBBLE), [dots([[9, 8.5], [15, 8.5]], 2.2), S('M8.5 11.5a3.5 3.5 0 0 0 7 0', 1.6)])],
  'review': [L(cham(4, 4, 16, 18, 3.5), star5(12, 13.5, 4.5, 1.9)), L(R(8.5, 2, 7, 3.6, 1.2))],
  'rating': [L([star5(12, 8.5, 6, 2.6), star5(5.3, 17, 3.4, 1.5), star5(18.7, 17, 3.4, 1.5)], S(starFacets(12, 8.5, 2.6), 0.8))],
  'nps-score': [L([arc(12, 17, 8, 184, 236, 3.2), arc(12, 17, 8, 244, 296, 3.2), arc(12, 17, 8, 304, 356, 3.2), S('M12 17l4.3-4.6', 2), C(12, 17, 2.2)]),
    L(S('M6 21.5h12', 1.6))],
  'survey': [L(DOC, [FOLD, C(8.8, 10, 1.5), S('M12 10h4', 1.4), O(8.8, 14, 1.5, 1.1), S('M12 14h4', 1.4), C(8.8, 18, 1.5), S('M12 18h3', 1.4)])],
  'testimonial': [L(P(BUBBLE_CHAM), [C(8.8, 8.8, 1.9), S('M10.7 8.8c0 2.3-1.2 3.8-3.2 4.5', 1.4), C(14.8, 8.8, 1.9), S('M16.7 8.8c0 2.3-1.2 3.8-3.2 4.5', 1.4)])],
  'support-ticket': [L(P('M2.5 7.5A1.5 1.5 0 0 1 4 6h16a1.5 1.5 0 0 1 1.5 1.5v2.7a1.8 1.8 0 0 0 0 3.6v2.7A1.5 1.5 0 0 1 20 18H4a1.5 1.5 0 0 1-1.5-1.5v-2.7a1.8 1.8 0 0 0 0-3.6z'),
    [dots([[15.5, 8.3], [15.5, 10.8], [15.5, 13.3], [15.5, 15.8]], 1.3), S('M6.5 10h5.5M6.5 13.8h3.5', 1.4)])],
  'live-chat': [L(P(BUBBLE), dots([[8, 10], [12, 10], [16, 10]], 2.2)), L(C(19.5, 4.5, 2.5))],
  'referral': [L([C(5.5, 13, 2.5), P('M1.8 21a3.7 3.7 0 0 1 7.4 0z'), C(18.5, 13, 2.5), P('M14.8 21a3.7 3.7 0 0 1 7.4 0z')]),
    L([S('M5.5 8Q11 2 16.3 5.3', 1.8), P('M18.4 7.1L15 6.8l2.6-3z')])],
  'vip-customer': [L(C(12, 9.9, 3.2)), L(P('M3.8 21.5a8.2 8.2 0 0 1 16.4 0z'), S('M10 15.6l2 3 2-3', 1.4)), L(P('M8.6 5.5L8.1 2.1l2.1 1.5L12 1.5l1.8 2.1 2.1-1.5-.5 3.4z'))],
  'birthday': [L(R(3, 13.5, 18, 8, 1.5), S('M3 17c1.5 1.2 3 1.2 4.5 0s3-1.2 4.5 0 3 1.2 4.5 0 3-1.2 4.5 0', 1.2)),
    L([R(6.5, 9, 11, 4, 1.2), S('M12 9V6.8', 1.8)]),
    L(P('M12 2c1.2 1.4 1.8 2.3 1.8 3a1.8 1.8 0 0 1-3.6 0c0-.7.6-1.6 1.8-3z'))],
  'loyalty-card': [L(R(2, 5, 20, 14, 2), [gem(5.5, 8.7, 1.2), S('M8.8 8.7h5', 1.4), C(6, 14.3, 1.6), C(10, 14.3, 1.6), O(14, 14.3, 1.5, 1), O(18, 14.3, 1.5, 1)])],
  'customer-profile': [L(C(12, 12, 9.8), [O(12, 12, 8, 0.8), C(12, 9.5, 3), P('M6.4 18.1a6 6 0 0 1 11.2 0 7.8 7.8 0 0 1-11.2 0z')])],
  'account-manager': [L(HEAD), L(BODY, LAPEL), L(P('M18 12.8l3.8 1.4V17c0 2.4-1.6 4-3.8 4.8-2.2-.8-3.8-2.4-3.8-4.8v-2.8z'), gem(18, 17.2, 1.3))],
  'sales-target': [L([P('M1.8 21L9 8.5l3.8 6.3 2.2-3.3 7.2 9.5z'), S('M9 8.5V3', 1.6), P('M9 2.3h5l-1.3 1.8 1.3 1.8H9z')], S('M6.6 12.7l1.4 1.1L9.4 12l1.5 1.4 1-.8', 1.1))],
  'upsell': [L([P('M3 21.5v-4.5h5v-4.5h5V8h5.5a1 1 0 0 1 1 1v12.5z'), gem(15.75, 4.3, 2.3)], S('M3 19.2h16.5', 0.9))],
  'cross-sell': [L([cham(2.5, 11.5, 8.5, 10, 2.5, 1.2), cham(13, 11.5, 8.5, 10, 2.5, 1.2), S('M6.75 8.8C7.5 4 16.5 4 17.3 7.6', 1.8), P('M15.1 7.2h4.4l-2.2 2.9z')], S('M6.25 11.5v3.5M16.75 11.5v3.5', 1.4))],

  // ───── Communication
  'phone-incoming': [L([P(PHONE), S('M20.5 3.5l-5 5', 2), S('M15.5 4.8v3.7h3.7', 2)])],
  'phone-outgoing': [L([P(PHONE), S('M15.5 8.5l5-5', 2), S('M16.8 3.5h3.7v3.7', 2)])],
  'voicemail': [L([C(6.5, 12, 4.5), C(17.5, 12, 4.5), R(6.5, 14.6, 11, 1.9, 0)], [C(6.5, 12, 1.8), C(17.5, 12, 1.8)])],
  'sms': [L(R(3, 2.5, 11.5, 19, 2.5), [S('M7.5 5.2h2.5', 1.2), S('M7 18.8h3.5', 1.2)]),
    L(P('M13 7.5h6.5a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2H16l-3 2.5v-2.5h0a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2z'), dots([[14, 12], [16.25, 12], [18.5, 12]], 1.6))],
  'megaphone': [L(P('M2.5 10a1.5 1.5 0 0 1 1.5-1.5h3L16 4v15.5l-9-4.5H4a1.5 1.5 0 0 1-1.5-1.5z'), S('M7 8.5V15', 1)),
    L(R(17.5, 3, 2.4, 17.5, 1.2)), L(P('M6 15.5h3.2l1 5a1 1 0 0 1-1 1.2H8a1 1 0 0 1-1-.8z'))],
  'announcement': [L(cham(3, 5, 18, 16.5, 3.5), [S('M12 9.8v4.6', 2), dots([[12, 17.6]], 2.3)]), L(C(12, 4.3, 2.4))],
  'bell-ring': [L(P('M12 2.5a1.5 1.5 0 0 1 1.5 1.5v.4A6 6 0 0 1 18 10.3v4.2l2 2.5v1H4v-1l2-2.5v-4.2a6 6 0 0 1 4.5-5.9V4A1.5 1.5 0 0 1 12 2.5z'), S('M8.6 12.5a3.6 3.6 0 0 1 2-3.2', 1.1)),
    L(P('M9.8 19.5h4.4a2.2 2.2 0 0 1-4.4 0z')),
    L(S('M2.5 9.5a8.5 8.5 0 0 1 2.3-5.5M21.5 9.5a8.5 8.5 0 0 0-2.3-5.5', 1.6))],
  'at-sign': [L([O(12, 12, 3.5, 2.2), S('M15.5 8.5v4.75a2.5 2.5 0 0 0 5 0V12a8.5 8.5 0 1 0-3.4 6.8', 2.2)])],
  'send': [L(P('M3 3.8l18.5 8.2L3 20.2l2.8-8.2z'), S('M5.8 12h7.5', 1.4))],
  'paper-plane': [L([P('M21.5 2.5l-6 17-3.6-7.4-7.4-3.6z'), dots([[8, 16], [5.4, 18.6], [2.8, 21.2]], 1.8)], S('M21.5 2.5l-9.6 9.6', 1.3))],
  'reply': [L(P('M9.5 4.5v4c6.5.3 11 4 12 11-2.5-3.7-6.5-5.3-12-5.3v4.3l-7-7z'))],
  'forward': [L(P('M14.5 4.5v4c-6.5.3-11 4-12 11 2.5-3.7 6.5-5.3 12-5.3v4.3l7-7z'))],
  'inbox': [L(cham(3, 3, 18, 18, 3.5), [S('M3 14h4.5l1.5 2.5h6l1.5-2.5H21', 1.6), S('M12 5.5v5.5M9.3 8.5l2.7 2.7 2.7-2.7', 1.6)])],
  'outbox': [L(cham(3, 3, 18, 18, 3.5), [S('M3 14h4.5l1.5 2.5h6l1.5-2.5H21', 1.6), S('M12 11V5.5M9.3 8.2L12 5.5l2.7 2.7', 1.6)])],
  'newsletter': [L(cham(6, 3, 15.5, 18, 3.5), [R(9, 6.5, 4.5, 4, 0.6), S('M15.5 7h2.5M15.5 10h3.5M9 14h9.5M9 17.5h7', 1.3)]),
    L(P('M2.5 8h2v11.5a1 1 0 0 1-2 0z'))],
  'address-book': [L([cham(4, 2.5, 14.5, 19, 3), R(20, 7, 2, 3, 0.6), R(20, 11.5, 2, 3, 0.6), R(20, 16, 2, 3, 0.6)],
    [S('M7 2.5v19', 1.2), C(12.8, 9, 2.2), P('M8.8 16a4 4 0 0 1 8 0z')])],
  'video-meeting': [L(cham(4, 3.5, 16, 12, 3), [C(8.8, 7.8, 1.9), P('M5.8 13.5a3 3 0 0 1 6 0z'), C(15.2, 7.8, 1.9), P('M12.2 13.5a3 3 0 0 1 6 0z')]),
    L(P('M2 17h20l-1 2.5a1.5 1.5 0 0 1-1.4 1H4.4a1.5 1.5 0 0 1-1.4-1z'))],
  'microphone': [L(R(8.5, 2.5, 7, 12, 3.5), S('M8.5 6.5h3M8.5 9.5h3', 1)), L([S('M5.5 11a6.5 6.5 0 0 0 13 0', 2), S('M12 17.5v3.5M8.5 21.5h7', 2)])],
  'speaker': [L(cham(5, 2.5, 14, 19, 3), [O(12, 15, 3.4, 1.4), C(12, 15, 1.1), C(12, 7.5, 1.8)])],
  'comment': [L(P(BUBBLE), S('M7 8h10M7 11.5h6', 1.6))],
  'mention': [L(P(BUBBLE_ROUND), [O(12, 10.3, 2, 1.4), S('M14 8.3v2.9a1.4 1.4 0 0 0 2.8 0v-.9a4.8 4.8 0 1 0-1.9 3.8', 1.4)])],
  'email-open': [L(P('M2.5 10L12 3.5 21.5 10z')), L(cham(5.5, 5.5, 13, 10, 2.5), S('M8.5 9h5M8.5 12h7', 1.3)),
    L(P('M2.5 11.5l9.5 6.5 9.5-6.5v8a2 2 0 0 1-2 2h-15a2 2 0 0 1-2-2z'))],
  'broadcast': [L([C(12, 9, 2.2), S('M8.3 5.3a5.2 5.2 0 0 0 0 7.4M15.7 5.3a5.2 5.2 0 0 1 0 7.4M5.2 2.5a9.3 9.3 0 0 0 0 13M18.8 2.5a9.3 9.3 0 0 1 0 13', 1.8), P('M11 12.5h2l3 9H8z')], S('M9.6 18.5h4.8', 1))],
  'translate': [L(P('M4.5 2.5h8a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H8.5l-3 2.5v-2.5h-1a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2z'), S('M5.5 11l2.5-6 2.5 6M6.4 9h3.2', 1.3)),
    L(P('M11.5 9.5h8a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2h-1v2.5l-3-2.5h-4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2z'),
      S('M13.5 13.2h6M16.5 11.8v1.4M14.5 13.2c.6 2.6 2.4 4.3 4.7 5M18.5 13.2c-.6 2.6-2.4 4.3-4.7 5', 1.1))],
};
