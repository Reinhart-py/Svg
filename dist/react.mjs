// Aurum Icons React component. Usage: <AurumIcon name="invoice" /> (style: signature by default; core icons also have sleek | line | duotone | filled)
import { createElement } from 'react';
import { icons } from './aurum-icons.mjs';
let uid = 0;
export function AurumIcon({ name, variant = 'signature', size = 24, title, className = '', ...rest }) {
  const i = icons[name];
  if (!i || !i[variant]) return null;
  return createElement('svg', {
    xmlns: 'http://www.w3.org/2000/svg', width: size, height: size, viewBox: '0 0 24 24',
    fill: 'none', stroke: 'currentColor', strokeWidth: 1.5, strokeLinecap: 'round', strokeLinejoin: 'round',
    className: ('aurum-icon aurum-' + name + ' ' + className).trim(),
    role: title ? 'img' : undefined, 'aria-label': title, 'aria-hidden': title ? undefined : true,
    dangerouslySetInnerHTML: { __html: (title ? '<title>' + title + '</title>' : '') + i[variant].replace(/(aurum-[fs]-[a-z0-9-]+)/g, '$1-' + (++uid)) },
    ...rest,
  });
}
export default AurumIcon;
