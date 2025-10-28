'use client';
import { JSX, useEffect } from 'react';
import ReviewBatchInputs from './review-batch-inputs';
import ManualInputTable from './manual-input-table';
import { useEmissionsReviewStore } from '@/lib/stores/emissionsReviewStore';
import DataTabs from './data-tabs';
import BatchInputsTable from './BatchInputsTable';

const DataAnomaly = () => {
  const {
    anomalyManualInput,
    anomalyBatchInput,
    isLoading,
    assetTypeAll,
    fetchDataAnomaly,
    getAssetTypeAll,
  } = useEmissionsReviewStore();

  const tabs: { value: string; label: string; content: JSX.Element }[] = [
    {
      value: 'anomaly-of-manual-input',
      label: 'Anomaly Of Manual Input',
      content: (
        <ManualInputTable
          pagination={null}
          slug="anomaly"
          data={anomalyManualInput}
          isLoading={isLoading}
          assetTypeAll={assetTypeAll}
          fetchData={fetchDataAnomaly}
          getAssetTypeAll={getAssetTypeAll}
        />
      ),
    },
    {
      value: 'anomaly-of-batch-input',
      label: 'Anomaly Of Batch Input',
      content: (
        <BatchInputsTable
          pagination={null}
          slug="anomaly"
          data={anomalyBatchInput}
          isLoading={isLoading}
          assetTypeAll={assetTypeAll}
          fetchData={fetchDataAnomaly}
          getAssetTypeAll={getAssetTypeAll}
        />
      ),
    },
  ];

  return <DataTabs tabs={tabs} />;
};

export default DataAnomaly;
