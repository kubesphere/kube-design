import { createElement } from 'react';
import type { FC, ReactElement, SVGProps } from 'react';

/** Serialized SVG node: `[tagName, attributes, children?]`, attributes already in React form. */
export type IconNode = [tag: string, attrs: Record<string, string>, children?: IconNode[]];

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Primary color, applied through `currentColor`. */
  color?: string;
  /** Adds the `kubed-icon__${variant}` class name. */
  variant?: 'dark' | 'light' | 'coloured' | (string & {});
  /** Width and height of the icon. */
  size?: number | string;
}

export type Icon = FC<IconProps>;

// Duotone palette: the primary part of every icon is drawn with `currentColor`,
// the secondary part inherits `fill` from the root `<svg>`.
const PRIMARY_COLOR = '#324558';
const SECONDARY_COLOR = '#b6c2cd';

const toElements = (nodes: IconNode[]): ReactElement[] =>
  nodes.map(([tag, attrs, children], key) =>
    createElement(tag, { key, ...attrs }, children && toElements(children))
  );

export function createIcon(
  displayName: string,
  svgAttrs: Record<string, string>,
  nodes: IconNode[]
): Icon {
  // React elements are immutable, so the static children are built once and reused.
  let children: ReactElement[] | undefined;

  // React 19 passes `ref` as a regular prop, so it reaches `<svg>` through `...props`.
  const Component: Icon = ({ variant = 'dark', size = 16, className, ...props }) => {
    if (!children) children = toElements(nodes);

    return createElement(
      'svg',
      {
        ...svgAttrs,
        fill: SECONDARY_COLOR,
        color: PRIMARY_COLOR,
        ...props,
        width: size,
        height: size,
        className: `kubed-icon kubed-icon__${variant}${className ? ` ${className}` : ''}`,
      },
      children
    );
  };

  Component.displayName = displayName;
  return Component;
}
