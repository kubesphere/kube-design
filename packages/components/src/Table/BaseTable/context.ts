import * as React from 'react';

export const TableContext = React.createContext<{
  padding?: 'normal' | 'none';
  size?: 'small' | 'medium';
  stickyHeader?: boolean;
}>({});

export const useTableContext = () => React.useContext(TableContext);

export const TableLvContext = React.createContext<{
  variant?: 'body' | 'head';
  hasBorder?: boolean;
}>({});

export const useTableLvContext = () => React.useContext(TableLvContext);

/**
 * CSS variable on the table wrapper holding its visible width, for content that
 * must stay in view while the table scrolls horizontally.
 */
export const TABLE_VIEWPORT_WIDTH_VAR = '--kube-table-viewport-width';
