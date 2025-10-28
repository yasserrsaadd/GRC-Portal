'use client';
import { JSX, useState } from 'react';
import ReviewBatchInputs from './review-batch-inputs';
import ManualInputTable from './manual-input-table';
import { useEmissionsReviewStore } from '@/lib/stores/emissionsReviewStore';
import DataTabs from './data-tabs';
import BatchInputsTable from './BatchInputsTable';

const CollectedData = () => {
  const {
    manualCollectedData,
    manualPagination,
    manualIsLoading,
    batchCollectedData,
    batchPagination,
    batchIsLoading,
    assetTypeAll,
    fetchManualData,
    fetchBatchData,
    getAssetTypeAll,
  } = useEmissionsReviewStore();


  const tabs: { value: string; label: string; content: JSX.Element }[] = [
    {
      value: 'review-manual-input',
      label: 'Review Manual Input',
      content: (
        <ManualInputTable
          slug="collected-data"
          data={manualCollectedData}
          pagination={manualPagination}
          isLoading={manualIsLoading}
          assetTypeAll={assetTypeAll}
          fetchData={fetchManualData}
          getAssetTypeAll={getAssetTypeAll}
        />
      ),
    },
    {
      value: 'review-batch-input',
      label: 'Review Batch Input',
      content: (
        <BatchInputsTable
          slug="collected-data"
          data={batchCollectedData}
          pagination={batchPagination}
          isLoading={batchIsLoading}
          assetTypeAll={assetTypeAll}
          fetchData={fetchBatchData}
          getAssetTypeAll={getAssetTypeAll}
        />
      ),
    },
  ];

  return <DataTabs tabs={tabs} />;
};

export default CollectedData;
