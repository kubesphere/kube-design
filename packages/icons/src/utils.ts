import type { XastElement } from 'svgo';
import type { IconNode } from './runtime/createIcon';

export const toHumpName = (name: string): string =>
  name.replace(/[-_](.)/g, (g) => g[1].toUpperCase());

export const toComponentName = (name: string): string =>
  `${name.slice(0, 1).toUpperCase()}${toHumpName(name.slice(1))}`;

export const toKebabName = (name: string): string =>
  name
    .replace(/([a-z0-9])([A-Z])/g, '$1-$2')
    .replace(/_/g, '-')
    .toLowerCase();

// `fill-rule` -> `fillRule`, `xlink:href` -> `xlinkHref`; `data-*` / `aria-*` stay as-is.
const toReactAttrName = (name: string): string => {
  if (name === 'class') return 'className';
  if (/^(data|aria)-/.test(name)) return name;
  return name.replace(/[-:]([a-z])/g, (_, c: string) => c.toUpperCase());
};

export const toReactAttrs = (attributes: Record<string, string>): Record<string, string> => {
  const attrs: Record<string, string> = {};
  Object.entries(attributes).forEach(([name, value]) => {
    if (name === 'style') {
      throw new Error(`Inline style is not supported, got style="${value}"`);
    }
    attrs[toReactAttrName(name)] = value;
  });
  return attrs;
};

export const toIconNodes = (element: XastElement): IconNode[] =>
  element.children
    .filter((child): child is XastElement => child.type === 'element')
    .map((child) => {
      const children = toIconNodes(child);
      const attrs = toReactAttrs(child.attributes);
      return children.length ? [child.name, attrs, children] : [child.name, attrs];
    });
