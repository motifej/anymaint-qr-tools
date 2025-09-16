/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/
import React, { useMemo, useRef } from 'react';
import { AgGridReact } from 'ag-grid-react';
import type { ColDef, GridOptions } from 'ag-grid-community';

interface AgDataTableProps<T> {
  columnDefs: ColDef[];
  rowData: T[];
  tableName?: string;
  height?: number | string;
  readOnly?: boolean;
}

export default function AgDataTable<T extends object>({ columnDefs, rowData, tableName = 'table', height = 420 }: AgDataTableProps<T>) {
  const gridRef = useRef<AgGridReact<T>>(null);

  const defaultColDef = useMemo<ColDef>(() => ({
    resizable: true,
    sortable: true,
    filter: true,
    floatingFilter: true,
  }), []);

  const gridOptions = useMemo<GridOptions<T>>(() => ({
    ensureDomOrder: true,
    rowSelection: 'multiple',
    suppressDragLeaveHidesColumns: true,
    animateRows: true,
    onFirstDataRendered: () => {
      const api = gridRef.current?.api;
      if (!api) return;
      const all = api.getColumnDefs()?.map(c => (c as any).colId);
      if (all && all.length) api.autoSizeColumns(all);
    }
  }), []);

  return (
    <div className="ag-theme-quartz" style={{ width: '100%', height: typeof height === 'number' ? `${height}px` : height }}>
      <AgGridReact<T>
        ref={gridRef}
        rowData={rowData}
        columnDefs={columnDefs}
        defaultColDef={defaultColDef}
        gridOptions={gridOptions}
      />
    </div>
  );
}
