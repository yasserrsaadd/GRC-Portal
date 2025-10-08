'use client';

import { Button } from '@/components/common';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import type { Interaction } from '@/lib/types/stakeholder.types';
import { createColumnHelper } from '@tanstack/react-table';
import * as React from 'react';
import { FaEye, FaPlus } from 'react-icons/fa';
import { impactStyles, priorityStyles, statusStyles } from '../../utils/styles';
import { DataTable } from '../common/data-table';
import InteractionDetails from '../common/InteractionDetails';
import InteractionForm from './InteractionForm';

const filterConfigs = [
  {
    column: 'priority',
    label: '',
    placeholder: 'Priority',
    options: [
      { value: 'Low', label: 'Low' },
      { value: 'Medium', label: 'Medium' },
      { value: 'High', label: 'High' },
      { value: 'Critical', label: 'Critical' },
    ],
  },
  {
    column: 'status',
    label: '',
    placeholder: 'Status',
    options: [
      { value: 'reported', label: 'Reported' },
      { value: 'under-review', label: 'Under Review' },
      { value: 'investigating', label: 'Investigating' },
      { value: 'resolving', label: 'Resolving' },
      { value: 'resolved', label: 'Resolved' },
      { value: 'closed', label: 'Closed' },
    ],
  },
];

function InteractionsTable({ interactionsData }: { interactionsData: Interaction[] }) {
  const [isDialogOpen, setIsDialogOpen] = React.useState(false);
  const [selectedInteraction, setSelectedInteraction] = React.useState<Interaction | null>(null);
  const [isDetailsOpen, setIsDetailsOpen] = React.useState(false);

  const handleCloseDialog = () => {
    setIsDialogOpen(false);
  };

  const columnHelper = createColumnHelper<Interaction>();

  const columns = [
    columnHelper.accessor('id', {
      header: () => 'UID',
      cell: (info) => {
        const index = info.row.index + 1;
        return (
          <span className="font-medium whitespace-nowrap">S-{String(index).padStart(3, '0')}</span>
        );
      },
    }),
    columnHelper.accessor('title', {
      header: () => 'Title',
      cell: (info) => {
        const value = info.getValue();
        return <span className="block line-clamp-2 break-words min-w-[150px]">{value}</span>;
      },
    }),
    columnHelper.accessor('category', {
      header: () => 'Category',
      cell: (info) => {
        const value = info.getValue();
        return (
          <span className="block bg-[#F2F2F7] rounded-xl text-[#565E5E] py-1 px-4 capitalize min-w-[150px]">
            {value.replaceAll('-', ' ')}
          </span>
        );
      },
    }),
    columnHelper.accessor('status', {
      header: () => 'Status',
      cell: (info) => {
        const value = info.getValue()?.toLowerCase().trim();
        const style = statusStyles[value] || '';
        return (
          <span
            className={`flex justify-center py-1 px-6 rounded-xl capitalize whitespace-nowrap ${style} w-30`}
          >
            {value.includes('under-review') ? value.replace('-', ' ') : value}
          </span>
        );
      },
    }),
    columnHelper.accessor('priority', {
      header: () => 'Priority',
      cell: (info) => {
        const value = info.getValue()?.toLowerCase().trim();
        const style = priorityStyles[value] || '';

        return (
          <span
            className={`flex justify-center py-1 px-6 rounded-xl capitalize whitespace-nowrap ${style} w-30`}
          >
            {value}
          </span>
        );
      },
    }),
    columnHelper.accessor('impact', {
      header: () => 'Impact',
      cell: (info) => {
        const value = info.getValue()?.toLowerCase().trim();
        const style = impactStyles[value] || '';

        return (
          <span
            className={`flex justify-center py-1 px-6 rounded-xl capitalize whitespace-nowrap ${style} w-30`}
          >
            {value}
          </span>
        );
      },
    }),
    columnHelper.accessor('team', {
      header: () => 'Team',
      cell: (info) => {
        const value = info.getValue();
        return <span className="capitalize min-w-32 block">{value.replaceAll('-', ' ')}</span>;
      },
    }),
    columnHelper.accessor('location', {
      header: () => 'Location',
      cell: (info) => {
        const value = info.getValue();
        return <span className="capitalize">{value}</span>;
      },
    }),
    columnHelper.accessor('regulatory', {
      header: () => 'Regulatory',
      cell: (info) => {
        const value = info.getValue();
        return (
          <span className="py-1 px-6 rounded-xl bg-[#218D39] text-white uppercase">{value}</span>
        );
      },
    }),
    columnHelper.accessor('createdAt', {
      header: () => 'Date',
      cell: (info) => {
        const date = info.getValue();
        return (
          <span className="whitespace-nowrap min-w-[120px] block">
            {date ? date.split('T')[0] : ''}
          </span>
        );
      },
    }),
    columnHelper.display({
      id: 'action',
      header: () => '',
      cell: (info) => (
        <Button
          variant="OUTLINED"
          className="p-2 border"
          onClick={() => {
            setSelectedInteraction(info.row.original);
            setIsDetailsOpen(true);
          }}
        >
          <FaEye size={16} className="text-blue-500" />
        </Button>
      ),
    }),
  ];

  const popUp = [
    {
      trigger: (
        <Button variant="OUTLINED" className="flex items-center gap-1 font-semibold py-1.5">
          <FaPlus size={12} /> Report
        </Button>
      ),
      content: (
        <div>
          <DialogHeader>
            <DialogTitle className="py-3 border-b border-subtle">
              New Stakeholder Interaction
            </DialogTitle>
            <DialogDescription></DialogDescription>
          </DialogHeader>
          {/* Content*/}
          <InteractionForm onClose={handleCloseDialog} />
        </div>
      ),
      width: 'max-w-[90%] sm:max-w-lg md:max-w-xl lg:max-w-2xl xl:max-w-3xl',
      open: isDialogOpen,
      onOpenChange: setIsDialogOpen,
    },
    // add another dialog
  ];

  const handleExport = () => {
    console.log('export interactions');
  };

  return (
    <>
      <DataTable
        columns={columns}
        data={interactionsData}
        filterConfigs={filterConfigs}
        dialogs={popUp}
        onExport={handleExport}
      />
      {/* Details Modal*/}
      <Dialog open={isDetailsOpen} onOpenChange={setIsDetailsOpen}>
        <DialogContent className="max-w-[90%] sm:max-w-lg md:max-w-xl lg:max-w-2xl xl:max-w-3xl bg-white dark:bg-[#161616]">
          <DialogHeader>
            <DialogTitle className="py-3 border-b border-subtle">Interaction Details</DialogTitle>
          </DialogHeader>
          <InteractionDetails data={selectedInteraction} onClose={() => setIsDetailsOpen(false)} />
        </DialogContent>
      </Dialog>
    </>
  );
}

export default InteractionsTable;
