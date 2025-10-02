/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/
import React, { useMemo } from 'react';
import AgDataTable from '../components/AgDataTable';
import type { ColDef, ValueGetterParams } from 'ag-grid-community';
import { EventData } from '@/interfaces/api/events';
import { ToolData } from "@/interfaces/api/tools";
import { MachineStatusData } from "@/interfaces/api/machine-status";
import { UserData } from "@/interfaces/api/user";


interface EventHistoryProps {
  history: EventData[];
  loading: boolean;
  error: string | null;
}

const EventHistory: React.FC<EventHistoryProps> = ({ history, loading, error }) => {
  const formatDate = (val?: any) => {
    if (!val) return '';
    const d = new Date(String(val));
    if (isNaN(d.getTime())) return '';
    const pad = (n: number) => String(n).padStart(2, '0');
    return `${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${d.getFullYear()} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
  };

  const columns: ColDef<EventData>[] = useMemo(() => ([
    {
      headerName: 'ID',
      field: 'tool._id',
      valueGetter: (p: ValueGetterParams<EventData>) => p.data?._id ?? '',
      width: 110,
    },
    {
      headerName: 'TOOL NAME',
      field: 'tool.name',
      valueGetter: (p: ValueGetterParams<EventData>) => (p?.data?.tool as ToolData)?.name || '',
      flex: 1,
    },
    {
      headerName: 'TOOL ID',
      field: 'tool.id_num',
      valueGetter: (p: ValueGetterParams<EventData>) => (p?.data?.tool as ToolData)?.id_num || '',
      width: 140,
    },
    {
      headerName: 'TYPE',
      field: 'machineStatus.name',
      valueGetter: (p: ValueGetterParams<EventData>) => (p.data?.machineStatus as MachineStatusData)?.name || p.data?.status || '',
      width: 220,
    },
    {
      headerName: 'WORKER',
      field: 'worker.username',
      valueGetter: (p: ValueGetterParams<EventData>) => (p?.data?.worker as UserData)?.username || '',
      width: 180,
    },
    {
      headerName: 'EVENT START TIME',
      field: 'start',
      valueGetter: (p: ValueGetterParams<EventData>) => formatDate(p.data?.start || p.data?.createdAt),
      sort: 'desc',
      width: 220,
    },
    {
      headerName: 'FINISH TIME',
      field: 'finish',
      valueGetter: (p: ValueGetterParams<EventData>) => (p.data?.finish ? formatDate(p.data?.finish) : 'In Progress'),
      width: 200,
    },
    {
      headerName: 'SCHEDULE WORK',
      field: 'scheduleWork',
      valueGetter: (p: ValueGetterParams<EventData>) => formatDate(p.data?.scheduleWork),
      width: 220,
    },
  ]), []);

  if (error) {
    return <p>Error fetching history: {error}</p>;
  }

  if (loading) return <p>Loading history...</p>;
  if (!history || history.length === 0) return <p>No history found for this launch date.</p>;

  return <AgDataTable<EventData> columnDefs={columns} rowData={history} tableName="event-history" height={480} />;
};

export default EventHistory;
