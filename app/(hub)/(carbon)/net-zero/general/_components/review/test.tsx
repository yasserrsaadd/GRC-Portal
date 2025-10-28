import { useEmissionsReviewStore } from '@/lib/stores/emissionsReviewStore';
import { IDataset } from '@/lib/types/carbon.types';
import React, { useEffect } from 'react';

const Test = ({ status, selectedRow, selectedItemsId }: { status: string; selectedRow: number; selectedItemsId: number | undefined }) => {
  const { getItemSpecificities, collectedData, setSelectedRow, setSelectedItemsId, allItemSpecificities, emissionsAll, associatedFactors, emissions } =
    useEmissionsReviewStore();

  const data: IDataset | undefined = collectedData.find((item) => item.id === selectedRow);
  const companyAssetId = data?.items[selectedItemsId ?? 0]?.companyAssetId;

  useEffect(() => {
    if (companyAssetId) {
      getItemSpecificities(companyAssetId);
    }
  }, [companyAssetId, getItemSpecificities]);

  // Set Zustand state when dialog opens
  const handleOpenChange = (open: boolean) => {
    if (open) {
      setSelectedRow(selectedRow);
      setSelectedItemsId(selectedItemsId ?? null);
    }
  };

  console.log(selectedRow);
  console.log(selectedItemsId);
  console.log(companyAssetId);
  console.log(data);
  console.log(allItemSpecificities);
  console.log(emissionsAll);
  console.log(associatedFactors);
  console.log(emissions);
  return <div>Test</div>;
};

export default Test;
