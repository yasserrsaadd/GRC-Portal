import { useTranslation } from "react-i18next";
import ManualForm from "./ManualForm";
import ManualTable from "./ManualTable";
import { ManualInputsTabProps } from "@/lib/types/collect.types";


export default function ManualInputsTab({
  assetTypeDrop,
  assetTypeAll,
  AssetsError,
  handelAssetType,
  loading,
  getTableData,
  loadingTable,
  data,
  Status,
  error,
  allItemSpecificities,
}: ManualInputsTabProps) {
  const { t } = useTranslation();

  // Remove redundant useEffect since data is already loaded in CollectView
  // useEffect(() => {
  //   handelAssetType();
  // }, []);


  return (
    <>
      <ManualForm
        getTableData={getTableData as any}
        // dataCFByAT={dataCFByAT}
        AssetsError={AssetsError || null}
        loading={loading}
        allItemSpecificities={allItemSpecificities}
      />

      <ManualTable
        getTableData={getTableData as any}
        data={data}
        loading={loadingTable}
        Status={Status}
        assetTypeAll={assetTypeAll}
        // error={AssetsError}
        error={error}
      />
    </>
  );
}
