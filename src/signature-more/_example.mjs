// Example file format for new Signature icons (this file is a template and is ignored by the build).
import { helpers } from '../signature.mjs';
const { P, R, C, E, S, O, dots, gem, spark, cham, rosette, star5, L, DOC, FOLD } = helpers;

export const icons = [
  { name: 'example-doc', category: 'Documents', tags: 'example template sample', description: 'Example document with a seal. Use as a template.' },
];

export const drawings = {
  'example-doc': [L(DOC, [FOLD, S('M8 9h5M8 12.5h4')]), L(rosette(17, 17, 4.4, 10), gem(17, 17, 1.4))],
};
