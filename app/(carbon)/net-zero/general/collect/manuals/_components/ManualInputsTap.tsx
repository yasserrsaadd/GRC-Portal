import { ManualInputsTabProps } from "@/lib/types/collect.types";
import { useTranslation } from "react-i18next";
import ManualForm from "./ManualForm";
import ManualTable from "./ManualTable";


export default function ManualInputsTab({
  assetTypeDrop,
  assetTypeAll,
  AssetsError,
  loading,
  getTableData,
  loadingTable,
  data,
  Status,
  error,
  allItemSpecificities,
}: ManualInputsTabProps) {

  const { t } = useTranslation();

  const handleGetTableData = (type: string, page?: number) => {
    return getTableData(type as "manual" | "batch", page);
  };

  return (
    <>
      <ManualForm
        getTableData={handleGetTableData}
        AssetsError={AssetsError}
        assetTypeAll={assetTypeAll}
        assetTypeDrop={assetTypeDrop}

        loading={loading}
        allItemSpecificities={allItemSpecificities}
      />

      <ManualTable
        getTableData={getTableData as any}
        data={data}
        loading={loadingTable}
        Status={Status}
        assetTypeAll={assetTypeAll}
        error={error}
      />
    </>
  );
}
