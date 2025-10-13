"use client"

import { Button } from "@/components/ui/button";
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group";
import { Spinner } from "@/components/ui/spinner";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useDoubleMateriality } from "@/context/DoubleMaterialityContext";
import { useState } from "react";
import { CiSearch } from "react-icons/ci";
import { PiExportLight } from "react-icons/pi";
import * as XLSX from "xlsx";
import HeatMap from "./Partials/HeatMap";
import MaterialityGuide from "./Partials/MaterialityGuide";
import MaterialityTable from "./Partials/MaterialityTable";
import SingleMaterialityTable from "./Partials/SingleMaterialityTable";

const DoubleMaterialityAssessment = () => {
  const [active, setActive] = useState("Double Materiality Assessment");
  const [selectedItems, setSelectedItems] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  const { DMAData, PriorityLevels, prioritySelectColorMap, SingleMTData } =
    useDoubleMateriality();

  const doubleMateriality = DMAData;
  const singleMaterialityData = SingleMTData;

  const handleSelectItem = (id) => {
    setSelectedItems((prev) => {
      const isAlreadySelected = prev.includes(id);
      if (isAlreadySelected) {
        return prev.filter((item) => item !== id);
      } else {
        return [...prev, id];
      }
    });
  };

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value.toLowerCase());
  };

  const filteredDoubleMTData = doubleMateriality?.filter((item) => {
    if (!searchTerm) return true;
    return (
      item.name.toLowerCase().includes(searchTerm) ||
      item.Category.toLowerCase().includes(searchTerm)
    );
  });

  const filteredSingleMTData = singleMaterialityData?.filter((item) => {
    if (!searchTerm) return true;
    return (
      item.name.toLowerCase().includes(searchTerm) ||
      item.Category.toLowerCase().includes(searchTerm)
    );
  });

  const exportToExcel = (data, materialityType) => {
    // Filter data to include only items with IDs in selectedItems
    const filteredData = data.filter((item) =>
      selectedItems.includes(item.id.toString())
    );
    // If no items are selected, export all data
    const exportData = selectedItems.length > 0 ? filteredData : data;

    // Create a new workbook
    const workbook = XLSX.utils.book_new();

    // Convert the filtered data to a worksheet
    const worksheet = XLSX.utils.json_to_sheet(exportData);

    // Add the worksheet to the workbook
    XLSX.utils.book_append_sheet(
      workbook,
      worksheet,
      materialityType
    );

    // Generate the Excel file
    XLSX.writeFile(workbook, `${materialityType}.xlsx`);
  };

  return (
    <div>
      <MaterialityGuide />

      <HeatMap
        data={doubleMateriality}
        selectedItems={selectedItems}
        PriorityLevels={PriorityLevels}
        prioritySelectColorMap={prioritySelectColorMap}
      />

      <Tabs
        defaultValue="Double Materiality Assessment"
        className="pt-10"
        onValueChange={setActive}
      >
        <TabsList className="w-full flex items-center border-2 border-[#E8E7EA] h-auto p-2 gap-2 mb-6">
          <TabsTrigger
            value="Double Materiality Assessment"
            className="text-xl text-[#5a5a5a] dark:text-[#d3d3d3] dark:bg-[#474747] border-l-6 border-t-0 border-r-0 border-b-0 data-[state=active]:border-[#07838F] py-3 data-[state=active]:bg-[#E6F2F4] data-[state=active]:text-[#07838F] transition-colors duration-200"
          >
            Double Materiality Assessment
          </TabsTrigger>

          <TabsTrigger
            value="Single Materiality Assessment"
            className="text-xl text-[#5a5a5a] dark:text-[#d3d3d3] dark:bg-[#474747] border-l-6 border-t-0 border-r-0 border-b-0 data-[state=active]:border-[#07838F] py-3 data-[state=active]:bg-[#E6F2F4] data-[state=active]:text-[#07838F] transition-colors duration-200"
          >
            Single Materiality Assessment
          </TabsTrigger>
        </TabsList>

        <TabsContent value="Double Materiality Assessment">
          <div className="flex lg:flex-row flex-col items-center justify-between gap-5 p-3 mt-5 bg-white dark:bg-[#2d2d2d] rounded-lg base-border">
            <InputGroup className="w-full">
              <InputGroupAddon>
                <CiSearch className="w-5 h-5" />
              </InputGroupAddon>
              <InputGroupInput
                
                placeholder="Search by Topic Area or category"
                value={searchTerm}
                onChange={handleSearchChange}
              />
            </InputGroup>

            <Button
              className="border-[1px] relative z-0 w-[105px] h-[42px] text-sm font-bold rounded-lg text-[#07838F] border-[#07838F] bg-white dark:bg-[#3B3B3B] px-1 hover:bg-[#E6F2F4]"
              onClick={() => exportToExcel(filteredDoubleMTData, 'Double Materiality Assessment')}
            >
              <span className="me-1">
                <PiExportLight className="text-lg" />
              </span>
              <span>Export</span>
            </Button>
          </div>
          {DMAData ? (
            <MaterialityTable
              data={filteredDoubleMTData}
              onSelectItem={handleSelectItem}
              setSelectedItems={setSelectedItems}
            />
          ) : (
            <Spinner />
          )}
        </TabsContent>

        <TabsContent value="Single Materiality Assessment">
          <div className="flex lg:flex-row flex-col items-center justify-between gap-5 p-3 mt-5 bg-white dark:bg-[#2d2d2d] rounded-lg base-border">
            <InputGroup className="w-full">
              <InputGroupAddon>
                <CiSearch className="w-5 h-5" />
              </InputGroupAddon>
              <InputGroupInput
                className="dark:bg-[#2d2d2d] dark:text-white dark:border-gray-700"
                placeholder="Search by Topic Area or category"
                value={searchTerm}
                onChange={handleSearchChange}
              />
            </InputGroup>

            <Button
              className="border-[1px] relative z-0 w-[105px] h-[42px] text-sm font-bold rounded-lg text-secondary-300 border-secondary-300 bg-white px-1 hover:bg-gray-50"
              size="sm"
              onClick={() => exportToExcel(filteredSingleMTData, 'Single Materiality Assessment')}
            >
              <span className="me-1">
                <PiExportLight className="text-lg" />
              </span>
              <span>export</span>
            </Button>
          </div>
          {SingleMTData ? (
            <SingleMaterialityTable
              data={filteredSingleMTData}
              onSelectItem={handleSelectItem}
              setSelectedItems={setSelectedItems}
            />
          ) : (
            <Spinner />
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default DoubleMaterialityAssessment;
