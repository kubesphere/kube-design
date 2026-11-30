import React from 'react';
import { mockResizeObserver, mountWithTheme } from '@kubed/tests';
import { Table } from './Table';
import { TABLE_VIEWPORT_WIDTH_VAR } from './context';

mockResizeObserver();

describe('@kubed/components/Table/BaseTable/Table', () => {
  let clientWidth: jest.SpyInstance;

  beforeEach(() => {
    clientWidth = jest.spyOn(HTMLElement.prototype, 'clientWidth', 'get').mockReturnValue(600);
  });

  afterEach(() => {
    clientWidth.mockRestore();
  });

  it('sets the viewport width to the wrapper content width, without inline padding', () => {
    const root = mountWithTheme(
      <Table wrapperStyle={{ overflowX: 'auto', padding: '0 12px 12px' }}>
        <tbody />
      </Table>
    ).getDOMNode().parentElement!;

    const wrapper = root.querySelector<HTMLElement>('.kube-table-wrapper')!;
    expect(wrapper.style.getPropertyValue(TABLE_VIEWPORT_WIDTH_VAR)).toBe('576px');
  });
});
