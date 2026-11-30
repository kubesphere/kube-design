import React from 'react';
import { mockResizeObserver, mountWithTheme } from '@kubed/tests';
import { ColumnFiltersState, getCoreRowModel } from '@tanstack/react-table';
import { BaseDataTable } from './BaseTable';
import { useTable } from './hooks';

mockResizeObserver();

interface Row {
  name: string;
  status: string;
}

const columns = [
  { accessorKey: 'name', header: 'Name' },
  { accessorKey: 'status', header: 'Status' },
];

function TestTable({
  data = [],
  loading = false,
  columnFilters = [],
}: {
  data?: Row[];
  loading?: boolean;
  columnFilters?: ColumnFiltersState;
}) {
  const table = useTable<Row>({
    data,
    columns,
    loading,
    meta: { tableName: 'test' },
    state: { columnFilters },
    getCoreRowModel: getCoreRowModel(),
  });
  return <BaseDataTable table={table} />;
}

function emptyCell(root: Element) {
  return root.querySelector<HTMLTableCellElement>(
    '.kube-table-wrapper tbody .kube-table-row--empty > td'
  );
}

describe('@kubed/components/Table/DataTable/BaseTable', () => {
  it('renders the empty state inside the scroll container across every column', () => {
    const root = mountWithTheme(<TestTable />).getDOMNode().parentElement!;

    const cell = emptyCell(root);
    expect(cell).not.toBeNull();
    expect(cell!.colSpan).toBe(columns.length);
    expect(cell!.textContent).not.toBe('');
    // Nothing renders after the scroll container, where its scrollbar would sit above it.
    expect(root.querySelector('.kube-table-wrapper')!.nextElementSibling).toBeNull();
  });

  it('renders the filtered empty state inside the scroll container', () => {
    const root = mountWithTheme(
      <TestTable columnFilters={[{ id: 'name', value: 'missing' }]} />
    ).getDOMNode().parentElement!;

    expect(emptyCell(root)?.querySelectorAll('button, a, span').length).toBeGreaterThan(0);
  });

  it('renders no empty state while loading or with rows', () => {
    const loading = mountWithTheme(<TestTable loading />).getDOMNode().parentElement!;
    const rows = mountWithTheme(<TestTable data={[{ name: 'a', status: 'ok' }]} />).getDOMNode()
      .parentElement!;

    expect(emptyCell(loading)).toBeNull();
    expect(emptyCell(rows)).toBeNull();
  });
});
