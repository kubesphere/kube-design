import type { Config, CustomPlugin, XastElement, XastRoot } from 'svgo';

const PRIMARY_COLOR = /^#324558$/i;
const SECONDARY_COLOR = /^#b6c2cd$/i;

/**
 * Normalizes colors so icons can be themed from the root `<svg>`:
 * - the primary color becomes `currentColor` (driven by the `color` prop);
 * - `fill="none"` and the secondary color are dropped, so those shapes inherit the root `fill`;
 * - size and color attributes on the root `<svg>` are removed (the component sets them).
 */
const normalizeColors: CustomPlugin = {
  name: 'kubedNormalizeColors',
  fn: () => ({
    element: {
      enter: (node) => {
        const { attributes } = node;
        if (node.name === 'svg') {
          ['width', 'height', 'style', 'color'].forEach((name) => delete attributes[name]);
        }
        delete attributes.stroke;
        if (attributes.fill && /^none$/i.test(attributes.fill)) delete attributes.fill;
        if (attributes.fill && SECONDARY_COLOR.test(attributes.fill)) delete attributes.fill;
        Object.keys(attributes).forEach((name) => {
          if (PRIMARY_COLOR.test(attributes[name])) attributes[name] = 'currentColor';
        });
      },
    },
  }),
};

/** Hands the final AST to the caller instead of serializing it back to a string. */
const captureRoot = (onRoot: (svg: XastElement) => void): CustomPlugin => ({
  name: 'kubedCaptureRoot',
  fn: (root: XastRoot) => {
    const svg = root.children.find(
      (child): child is XastElement => child.type === 'element' && child.name === 'svg'
    );
    if (!svg) throw new Error('No <svg> element found');
    onRoot(svg);
    return null;
  },
});

/**
 * @param idPrefix unique per icon, so `<clipPath id>`s of different icons never collide on a page
 */
export const createSvgoConfig = (idPrefix: string, onRoot: (svg: XastElement) => void): Config => ({
  // single pass: prefixIds and captureRoot must run exactly once
  plugins: [
    {
      name: 'preset-default',
      params: {
        overrides: {
          // convertToQ mis-reflects the control point of a following `s` segment
          // (e.g. source/object/eye.svg comes out visibly distorted), so keep cubic curves.
          convertPathData: { convertToQ: false },
        },
      },
    },
    'removeTitle',
    'convertStyleToAttrs',
    'removeDimensions',
    { name: 'prefixIds', params: { prefix: idPrefix, delim: '-' } },
    normalizeColors,
    captureRoot(onRoot),
  ],
});
