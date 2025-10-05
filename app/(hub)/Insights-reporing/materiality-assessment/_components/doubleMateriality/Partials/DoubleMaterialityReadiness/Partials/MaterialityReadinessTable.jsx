import { Spinner } from "@/components/ui/spinner";
import { useDoubleMateriality } from "@/context/DoubleMaterialityContext";
import useTableSearchingAndSorting from "@/hooks/useTableSearchingAndSorting";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import cx from "clsx";
import React, { useEffect, useState } from "react";
import { CiSearch } from "react-icons/ci";
import { FaArrowUp } from "react-icons/fa";
import { FaArrowDown } from "react-icons/fa6";
import { IoCloseCircleOutline, IoLink } from "react-icons/io5";
import { MdModeEdit, MdOutlineFileDownload } from "react-icons/md";
import MultiselectFilter from "./MultiselectFilter";
import { IoIosCheckmarkCircleOutline } from "react-icons/io";
import { toast } from "sonner";
import axios from "axios";
import { TagsInput } from "@/components/ui/tags-input";

export default function MaterialityReadinessTable() {
  // Custom scrollbar styles
  const scrollbarStyles = `
    .scrollable-container::-webkit-scrollbar {
      width: 8px;
      height: 8px;
    }
    .scrollable-container::-webkit-scrollbar-track {
      background: #f1f5f9;
      border-radius: 4px;
    }
    .scrollable-container::-webkit-scrollbar-thumb {
      background: #cbd5e0;
      border-radius: 4px;
    }
    .scrollable-container::-webkit-scrollbar-thumb:hover {
      background: #a0aec0;
    }
  `;

  const {
    selectScope,
    postAssessmentData,
    postLoading,
    ReadinessLevel,
    PriorityLevels,
    readinessColorMap,
    prioritySelectColorMap,
    getReport,
    reportLoading,
    getAssessmentData,
  } = useDoubleMateriality();
  const {
    selection,
    sortedData,
    search,
    reverseSortDirection,
    edit,
    value,
    handleSearchChange,
    handleSort,
    setEdit,
    setValue,
    setReverseSortDirection,
  } = useTableSearchingAndSorting(selectScope);
  // const [selection, setSelection] = useState([]);
  const [selectedReadinessLevel, setSelectedReadinessLevel] = useState({});
  const [selectedPriorityState, setSelectedPriorityState] = useState({});
  const [evidenceUrls, setEvidenceUrls] = useState({});
  const [evidenceFile, setEvidenceFile] = useState({});
  const [evidences, setEvidence] = useState({});
  const [backEndEvidences, setBackEndEvidence] = useState({});
  const [uploadLoading, setUploadLoading] = useState({});
  const [actionItems, setActionItems] = useState({});
  const [Owner, setOwner] = useState({});
  const [DueDate, setDueDate] = useState({});
  const [Financial, setFinancial] = useState({});

  useEffect(() => {
    getAssessmentData();
  }, []);

  useEffect(() => {
    // setSortedData(selectScope?.topics);
    setEdit(false);
  }, [selectScope]);

  useEffect(() => {
    sortedData?.forEach((item) =>
      item?.questions?.forEach((question, idx) => {
        if (question?.evidence) {
          setBackEndEvidence((prev) => ({
            ...prev,
            [`${item.id}-${idx}`]: question?.evidence[0],
          }));
        }
      })
    );
  }, [sortedData]);
  const updateEditState = () => {
    const newEditState = selection.reduce((acc, rowId) => {
      acc[rowId] = true;
      return acc;
    }, {});

    // Update state
    setEdit((prevEditState) => ({
      ...prevEditState,
      ...newEditState,
    }));
  };
  let DueDateError = false;
  let actionItemsError = false;
  const actionItemsKey = Object.keys(actionItems);
  const DueDateKey = Object.keys(DueDate);

  actionItemsKey.forEach((key) => {
    // //console.log(key);
    if (DueDateKey.includes(key)) {
      const length1 = actionItems[key]?.length;
      const length2 = DueDate[key]?.length;
      if (length1 === length2) {
        // //console.log(`Key ${key} has equal length in both objects: ${length1}`);
        DueDateError = false;
      } else {
        DueDateError = true;
      }
    } else {
      DueDateError = true;
    }
  });
  DueDateKey.forEach((key) => {
    if (actionItemsKey.includes(key)) {
      const length1 = actionItems[key]?.length;
      const length2 = DueDate[key]?.length;
      if (length2 === length1) {
        // //console.log(`Key ${key} has equal length in both objects: ${length1}`);
        actionItemsError = false;
        // //console.log(actionItemsError);
      } else {
        actionItemsError = true;
        // //console.log(actionItemsError);
      }
    } else {
      actionItemsError = true;
      // //console.log(actionItemsError);
    }
  });

  const handleSelectReadinessChange = (id, value) => {
    setSelectedReadinessLevel((prev) => ({ ...prev, [id]: value }));
  };
  const handleSelectPriorityChange = (rowId, value) => {
    setSelectedPriorityState((prev) => ({ ...prev, [rowId]: value }));
  };
  const handleFileInputChange = (rowId, file, type) => {
    if (type === "delete") {
      // Remove the item from the state
      setEvidenceFile((prev) => {
        const updatedFiles = { ...prev };
        delete updatedFiles[rowId];
        return updatedFiles;
      });
      setEvidence((prev) => {
        const updatedFiles = { ...prev };
        delete updatedFiles[rowId];
        return updatedFiles;
      });
      setBackEndEvidence((prev) => {
        const updatedFiles = { ...prev };
        delete updatedFiles[rowId];
        return updatedFiles;
      });
    } else {
      // Update evidenceFile with the new file
      setEvidenceFile((prev) => ({ ...prev, [rowId]: file }));
    }
  };
  const handleURLInputChange = (rowId, file) => {
    // Update evidenceFile with the file
    setEvidenceUrls((prev) => ({ ...prev, [rowId]: file }));
  };
  const handleActionItemsInputChange = (rowId, value) => {
    setActionItems((prev) => ({ ...prev, [rowId]: value }));
  };
  const handleSelectFinancialChange = (rowId, tags) => {
    setFinancial((prev) => ({ ...prev, [rowId]: tags }));
  };
  const handleOwnerChange = (rowId, tags) => {
    setOwner((prev) => ({ ...prev, [rowId]: tags }));
  };
  const handleDueDateChange = (rowId, tags) => {
    setDueDate((prev) => ({ ...prev, [rowId]: tags }));
  };
  const uploadEvidence = async (rowId) => {
    // let fileArray;
    setUploadLoading((prev) => ({ ...prev, [rowId]: true }));
    const formData = new FormData();

    if (evidenceFile[rowId]) {
      if (Array.isArray(evidenceFile[rowId])) {
        evidenceFile[rowId].forEach((file) =>
          formData.append("evidence_files", file)
        );
      } else {
        formData.append("evidence_files", evidenceFile[rowId]);
      }
    }

    if (evidenceFile[rowId]) {
      try {
        let { data: UploadedFile } = await axios.post(
          `${process.env.NEXT_PUBLIC_S1_URL}/upload_evidence_files`,
          formData,
          {
            headers: {
              "Content-Type": "multipart/form-data",
              Authorization: `Bearer ${process.env.NEXT_PUBLIC_TOKEN}`,
            },
          }
        );
        setUploadLoading((prev) => ({ ...prev, [rowId]: false }));

        //console.log(UploadedFile);
        toast.success("File uploaded successfully");
        const fileArray = Object.entries(UploadedFile).map(([name, url]) => ({
          name,
          url,
        }));
        setEvidence((prev) => ({ ...prev, [rowId]: fileArray }));
      } catch {
        setUploadLoading((prev) => ({ ...prev, [rowId]: false }));

        toast.error("File not uploaded");
      }
    }
  };
  const collectData = () => {
    const data = {
      name: selectScope.name,
      solved: selectScope.solved,
      title: selectScope.title,
      topics: selectScope.topics.map((item) => {
        return {
          id: item.id,
          name: item.name,
          questions: item.questions.map((question, idx) => {
            const readinessLevelEntry = Object.entries(ReadinessLevel).find(
              ([, val]) => val === selectedReadinessLevel[`${item.id}-${idx}`]
            );
            const readinessLevel = readinessLevelEntry
              ? Number(readinessLevelEntry[0])
              : null;
            const FinancialLevelEntry = Object.entries(ReadinessLevel).find(
              ([, val]) => val === Financial[`${item.id}-${idx}`]
            );
            const FinancialLevel = FinancialLevelEntry
              ? Number(FinancialLevelEntry[0])
              : null;
            const selectedPriorityEntry = Object.entries(PriorityLevels).find(
              ([, val]) => val === selectedPriorityState[`${item.id}-${idx}`]
            );
            const selectedPriority = selectedPriorityEntry
              ? Number(selectedPriorityEntry[0])
              : null;
            return {
              id: question.id,
              questionText: question.questionText,
              CSRDReference: question.CSRDReference,
              Financial_Materiality:
                FinancialLevel === null
                  ? question.Financial_Materiality
                  : FinancialLevel,
              Impact_Materiality:
                readinessLevel === null ? question.Impact_Materiality : readinessLevel,
              evidence: [
                !evidences[`${item.id}-${idx}`]
                  ? (question.evidence && question.evidence[0]) || null
                  : evidences[`${item.id}-${idx}`],
                !evidenceUrls[`${item.id}-${idx}`]
                  ? (question.evidence && question.evidence[1]) || null
                  : evidenceUrls[`${item.id}-${idx}`],
              ],
              priority:
                selectedPriority === null ? question.priority : selectedPriority,
              actionItems: !actionItems[`${item.id}-${idx}`]
                ? question.actionItems
                : actionItems[`${item.id}-${idx}`],
              owner: !Owner[`${item.id}-${idx}`]
                ? question.owner
                : Owner[`${item.id}-${idx}`],
              date: !DueDate[`${item.id}-${idx}`]
                ? question.date
                : DueDate[`${item.id}-${idx}`],
              // tags: tags[`${item.id}-${idx}`] || [],
            };
          }),
        };
      }),
      url: selectScope.url,
    };
    postAssessmentData(data);
  };

  const rows = sortedData?.map((item) =>
    item.questions.map((question, idx) => {
      const selected = selection?.includes(item.id);
      const rowId = `${item.id}-${idx}`;
      const isFirstQuestion = idx === 0;
      const isDisabled = question.solved === true;

      const currentActionItem = actionItems[`${item.id}-${idx}`]?.length;
      const currentDueDate = DueDate[`${item.id}-${idx}`]?.length;

      return (
        <React.Fragment key={rowId}>
          <TableRow
            className={`${cx({
              ["bg-[#07838F1A]"]: selected,
            })}`}
          >
            {isFirstQuestion && (
              <TableCell rowSpan={item.questions.length} className="w-[15%] min-w-[120px] bg-white dark:bg-[#282828] border-r border-border">
                <p className="text-left text-sm font-medium">{item.name}</p>
              </TableCell>
            )}
            {/* Topic question column */}
            <TableCell className="w-[35%] min-w-[250px] px-4">
              <p
                className={`text-left text-sm leading-5 ${!edit && isDisabled ? "cursor-not-allowed opacity-50" : ""
                  }`}
              >
                {question.questionText}
              </p>
            </TableCell>

            {/* Readiness Level column */}
            <TableCell className="w-[12%] min-w-[150px] px-2">
              <div className="w-full">
                <Select
                  value={Financial[rowId] || ReadinessLevel[question.Financial_Materiality] || ""}
                  disabled={!edit && isDisabled}
                  onValueChange={(value) => {
                    handleSelectFinancialChange(rowId, value);
                  }}
                >
                  <SelectTrigger
                    className="w-full rounded-xl text-xs"
                    style={{
                      backgroundColor: readinessColorMap[Financial[rowId] || ReadinessLevel[question.Financial_Materiality]]?.bg || "#f8f9fa",
                      color: readinessColorMap[Financial[rowId] || ReadinessLevel[question.Financial_Materiality]]?.text || "#000",
                      border: `1px solid ${readinessColorMap[Financial[rowId] || ReadinessLevel[question.Financial_Materiality]]?.border || "#e9ecef"}`,
                      fontSize: "14px",
                      fontWeight: "500",
                      padding: "16px 12px"
                    }}
                  >
                    <SelectValue placeholder="Select your level" />
                  </SelectTrigger>
                  <SelectContent className="bg-white">
                    {Object.keys(readinessColorMap).map((level) => (
                      <SelectItem key={level} value={level}>
                        {level}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </TableCell>
            {/* Readiness Level column */}
            <TableCell className="w-[12%] min-w-[150px] px-2">
              <div className="w-full">
                <Select
                  value={selectedReadinessLevel[rowId] || ReadinessLevel[question.Impact_Materiality] || ""}
                  disabled={!edit && isDisabled}
                  onValueChange={(value) => {
                    handleSelectReadinessChange(rowId, value);
                  }}
                >
                  <SelectTrigger
                    className="w-full rounded-xl text-xs"
                    style={{
                      backgroundColor: readinessColorMap[selectedReadinessLevel[rowId] || ReadinessLevel[question.Impact_Materiality]]?.bg || "#f8f9fa",
                      color: readinessColorMap[selectedReadinessLevel[rowId] || ReadinessLevel[question.Impact_Materiality]]?.text || "#000",
                      border: `1px solid ${readinessColorMap[selectedReadinessLevel[rowId] || ReadinessLevel[question.Impact_Materiality]]?.border || "#e9ecef"}`,
                      fontSize: "14px",
                      fontWeight: "500",
                      padding: "16px 12px"
                    }}
                  >
                    <SelectValue placeholder="Select your level" />
                  </SelectTrigger>
                  <SelectContent className="bg-white">
                    {Object.keys(readinessColorMap).map((level) => (
                      <SelectItem key={level} value={level}>
                        {level}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </TableCell>

            {/* Evidence/Notes column */}
            <TableCell
              className={`w-[20%] min-w-[200px] px-2 ${!value.includes("Evidence") ? "hidden" : ""
                }  ${!edit && isDisabled ? "cursor-not-allowed opacity-50" : ""}`}
            >
              <div
                className={`w-full flex flex-col ${!edit && isDisabled ? "cursor-not-allowed opacity-50" : ""
                  }`}
              >
                {!backEndEvidences[rowId] &&
                  !evidenceFile[rowId] &&
                  !evidenceFile[rowId]?.length ? (
                  <Input
                    leftSection={<MdOutlineFileDownload className="w-5 h-5" />}
                    variant="unstyled"
                    placeholder="Upload evidence"
                    className="w-full bg-[#F2F2F2] mb-3"
                    radius="md"
                    leftSectionPointerEvents="none"
                    disabled={!edit && isDisabled ? isDisabled : ""}
                    onChange={(file) => handleFileInputChange(rowId, file)}
                    multiple
                    type="file"
                  />
                ) : (
                  <div className="flex items-center justify-around mb-1">
                    <div className="text-start w-10/12 ">
                      {(backEndEvidences &&
                        backEndEvidences[rowId]?.map((item, indx) => (
                          <Button
                            key={indx}
                            variant="subtle"
                            href={item?.url}
                            target="_blank"
                            component="a"
                            className="w-full py-0"
                          >
                            <p key={indx} className="truncate py-0">
                              {item.name}
                            </p>
                          </Button>
                        ))) ||
                        evidenceFile[rowId]?.map((item, indx) => (
                          <p key={indx} className="truncate ">
                            {item.name}
                          </p>
                        ))}
                    </div>
                    <div className="flex">
                      {uploadLoading[rowId] ? (
                        <Spinner />
                      ) : (
                        <>
                          <IoCloseCircleOutline
                            className={` text-red-600 ${!edit && isDisabled ? " cursor-not-allowed" : "cursor-pointer"
                              }`}
                            onClick={() => {
                              if (!edit && isDisabled) return;
                              if (evidenceFile[rowId] || backEndEvidences[rowId])
                                handleFileInputChange(rowId, [], "delete");
                              // if (evidence) question.evidence[0] = null;
                            }}
                          />
                          {evidenceFile[rowId] && !evidences[rowId] && (
                            <IoIosCheckmarkCircleOutline
                              className={` text-green-600 ${!edit && isDisabled ? " cursor-not-allowed" : "cursor-pointer"
                                }`}
                              onClick={() => {
                                // if (!edit && isDisabled) return;
                                // if (evidenceFile[rowId])
                                //   handleFileInputChange(rowId, [], "delete");
                                // if (evidence) question.evidence[0] = null;
                                uploadEvidence(rowId);
                              }}
                            />
                          )}
                        </>
                      )}
                    </div>
                  </div>
                )}
                <Input
                  leftSection={<IoLink className="w-5 h-5" />}
                  variant="unstyled"
                  placeholder="enter an URL"
                  className="w-full bg-[#e3f0fd]"
                  radius="md"
                  leftSectionPointerEvents="none"
                  disabled={!edit && isDisabled ? isDisabled : ""}
                  onChange={(e) => handleURLInputChange(rowId, e.target.value)}
                  defaultValue={question?.evidence && question?.evidence[1]}
                />
              </div>
            </TableCell>

            {/* Priority column */}
            <TableCell className="w-[8%] min-w-[100px] px-2">
              <div className="w-full">
                <Select
                  value={selectedPriorityState[rowId] || PriorityLevels[question.priority] || ""}
                  disabled={!edit && isDisabled}
                  onValueChange={(value) => handleSelectPriorityChange(rowId, value)}
                >
                  <SelectTrigger
                    className="w-full rounded-xl text-xs"
                    style={{
                      backgroundColor: prioritySelectColorMap[selectedPriorityState[rowId] || PriorityLevels[question.priority]]?.bg || "rgba(0, 0, 0, 0.1)",
                      color: prioritySelectColorMap[selectedPriorityState[rowId] || PriorityLevels[question.priority]]?.text || "#000",
                      border: "none",
                      fontWeight: "500",
                      fontSize: "14px",
                      padding: "16px 12px"
                    }}
                  >
                    <SelectValue placeholder="Priority" />
                  </SelectTrigger>
                  <SelectContent className="bg-white">
                    {Object.keys(prioritySelectColorMap).map((level) => (
                      <SelectItem key={level} value={level}>
                        {level}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </TableCell>
            {/* Action Items columns */}
            <TableCell
              className={`w-[15%] min-w-[180px] px-2 ${!value.includes("Action Items") ? "hidden" : ""
                }`}
            >
              <div className="w-full">
                <TagsInput
                  placeholder="Press Enter to add item"
                  // maxTags={4}
                  disabled={!edit && isDisabled ? isDisabled : ""}
                  clearable
                  defaultValue={
                    Array.isArray(question?.actionItems)
                      ? question.actionItems.filter(
                        (item) => item && typeof item === "string"
                      )
                      : []
                  }
                  onChange={(tags) => handleActionItemsInputChange(rowId, tags)}
                  className={` ${currentActionItem !== currentDueDate
                    ? "border-2 border-red-700 rounded-md"
                    : ""
                    }`}
                />
                {currentDueDate !== currentActionItem ? (
                  // {setDueDateError(true)}
                  <p className="text-xs text-center text-red-500 capitalize">
                    the count of action items must equal Due Date items.
                  </p>
                ) : (
                  ""
                )}
              </div>
            </TableCell>

            <TableCell
              className={`w-[10%] min-w-[120px] px-2 ${!value.includes("Owner") ? "hidden" : ""
                }`}
            >
              <div className="w-full">
                <Textarea
                  placeholder="Enter Owner"
                  className="w-full text-sm"
                  disabled={!edit && isDisabled ? isDisabled : ""}
                  onChange={(e) => handleOwnerChange(rowId, e.target.value)}
                  defaultValue={question.owner}
                  rows={2}
                />
              </div>
            </TableCell>
            {/* DueDate input */}
            <TableCell
              className={`w-[10%] min-w-[120px] px-2 ${!value.includes("DueDate") ? "hidden" : ""
                }`}
            >
              <div className="w-full">
                <TagsInput
                  placeholder="Press Enter to add a item"
                  disabled={!edit && isDisabled ? isDisabled : ""}
                  className={`w-full ${currentActionItem !== currentDueDate
                    ? "border-2 border-red-700 rounded-md"
                    : ""
                    }`}
                  clearable
                  defaultValue={
                    Array.isArray(question?.date)
                      ? question.date.filter((item) => item && typeof item === "string")
                      : []
                  }
                  onChange={(tags) => handleDueDateChange(rowId, tags)}
                />
                {currentActionItem !== currentDueDate ? (
                  // {setDueDateError(true)}
                  <p className="text-xs text-center text-red-500 capitalize">
                    the count of Due Date items must equal action items.
                  </p>
                ) : (
                  ""
                )}
              </div>
            </TableCell>
          </TableRow>
        </React.Fragment>
      );
    })
  );

  return (
    <div className="w-full">
      <style dangerouslySetInnerHTML={{ __html: scrollbarStyles }} />
      {!sortedData ? (
        <Spinner />
      ) : (
        <div className="flex flex-col">
          <h1 className="hidden mb-3 text-center capitalize md:block">
            To scroll Right and left Hold Shift and Scroll using your mouse
          </h1>

          <div className="p-2 my-1 shadow-lg grid items-center  xl:justify-between px-4 bg-white xl:grid-cols-3 rounded-lg w-full">
            <div className="xl:col-span-1 w-full flex justify-center xl:justify-start">
              <Button
                className="text-black dark:text-white dark:hover:bg-gray-700 bg-transparent hover:bg-transparent hover:text-black border border-gray-600 w-full xl:w-auto"
                onClick={updateEditState}
              >
                <MdModeEdit className="me-1" />
                Edit
              </Button>
            </div>
            <div className="xl:col-span-2 grid items-start  justify-center grid-cols-1 lg:grid-cols-3 xl:grid-cols-4 sm:items-center w-full lg:gap-5">
              <div className="md:col-span-1 hidden xl:flex justify-center items-center m-3  p-2 rounded-lg shadow-sm ms-auto "></div>

              <div className=" md:col-span-1 m-3  bg-[#EBEBEB] rounded-lg shadow-sm md:ms-auto mx-auto w-full">
                <MultiselectFilter setValue={setValue} value={value} />
              </div>

              <Input
                className="w-full col-span-2 dark:bg-[#2d2d2d] dark:text-white"
                placeholder="Search by Topic Area or Assessment Question"
                rightSection={<CiSearch className="w-5 h-5" />}
                value={search}
                onChange={handleSearchChange}
              // disabled
              />
            </div>
          </div>

          {search && sortedData?.length === 0 ? (
            <h1 className="mt-5 text-center capitalize">Your Search is not Found</h1>
          ) : (
            <div className="p-2 my-1 w-full bg-white shadow-lg rounded-xl dark:bg-[#282828] dark:text-white">
              <div
                className="overflow-x-auto w-full scrollable-container border rounded-lg"
              >
                <Table className="w-full table-fixed dark:bg-[#282828] dark:text-white border-collapse border-spacing-0">
                  <TableHeader className="pb-6 dark:bg-[#282828] ">
                    <TableRow className="text-[#9C9C9C]">
                      {/* <Table.Th className="">
                        <Checkbox
                          onChange={toggleAll}
                          checked={
                            selection.length ===
                            DoubleMaterialityData?.topicTitle?.length
                          }
                          indeterminate={
                            selection.length > 0 &&
                            selection.length !==
                              DoubleMaterialityData?.topicTitle?.length
                          }
                          color="#07838F"
                        />
                      </Table.Th> */}
                      <TableHead
                        className="w-[15%] min-w-[120px] text-center cursor-pointer bg-white dark:bg-[#282828]"
                        onClick={() => {
                          handleSort("name");
                          setReverseSortDirection((prev) => !prev);
                        }}
                      >
                        <h1 className="flex items-center justify-center gap-3 text-sm font-medium">
                          Topic Area
                          {reverseSortDirection === true ? (
                            <FaArrowUp className="ms-1 text-[#00C0A9]" />
                          ) : (
                            <FaArrowDown className="ms-1 text-[#00C0A9]" />
                          )}
                        </h1>
                      </TableHead>
                      <TableHead
                        className="w-[35%] min-w-[250px] text-center cursor-pointer"
                        onClick={() => {
                          handleSort("questionText");
                          setReverseSortDirection((prev) => !prev);
                        }}
                      >
                        <h1 className="flex items-center justify-center gap-3 text-sm font-medium">
                          Assessment Question
                          {reverseSortDirection === true ? (
                            <FaArrowUp className="ms-1 text-[#00C0A9]" />
                          ) : (
                            <FaArrowDown className="ms-1 text-[#00C0A9]" />
                          )}
                        </h1>
                      </TableHead>
                      <TableHead className="w-[12%] min-w-[150px] text-center">
                        <h1 className="flex items-center justify-center gap-3 text-sm font-medium">
                          Financial Materiality
                          <FaArrowDown className="ms-1 text-[#00C0A9]" />
                        </h1>
                      </TableHead>
                      <TableHead className="w-[12%] min-w-[150px] text-center">
                        <h1 className="flex items-center justify-center gap-3 text-sm font-medium">
                          Impact Materiality
                          <FaArrowDown className="ms-1 text-[#00C0A9]" />
                        </h1>
                      </TableHead>
                      <TableHead
                        className={`w-[20%] min-w-[200px] text-center ${!value.includes("Evidence") ? "hidden" : ""
                          }`}
                      >
                        <h1 className="flex items-center justify-center gap-3 text-sm font-medium">
                          Evidence/Notes <FaArrowDown className="ms-1 text-[#00C0A9]" />
                        </h1>
                      </TableHead>
                      <TableHead className="w-[8%] min-w-[100px] text-center">
                        <h1 className="flex items-center justify-center gap-3 text-sm font-medium">
                          Priority <FaArrowDown className="ms-1 text-[#00C0A9]" />
                        </h1>
                      </TableHead>
                      <TableHead
                        className={`w-[15%] min-w-[180px] text-center ${!value.includes("Action Items") ? "hidden" : ""
                          }`}
                      >
                        <h1 className="flex items-center justify-center gap-3 text-sm font-medium">
                          Action Items
                          <FaArrowDown className="ms-1 text-[#00C0A9]" />
                        </h1>
                      </TableHead>
                      <TableHead
                        className={`w-[10%] min-w-[120px] text-center ${!value.includes("Owner") ? "hidden" : ""
                          }`}
                      >
                        <h1 className="flex items-center justify-center gap-3 text-sm font-medium">
                          Owner
                          <FaArrowDown className="ms-1 text-[#00C0A9]" />
                        </h1>
                      </TableHead>
                      <TableHead
                        className={`w-[10%] min-w-[120px] text-center ${!value.includes("DueDate") ? "hidden" : ""
                          }`}
                      >
                        <h1 className="flex items-center justify-center gap-3 text-sm font-medium">
                          Due Date
                          <FaArrowDown className="ms-1 text-[#00C0A9]" />
                        </h1>
                      </TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody className="text-base font-semibold text-gray-600">
                    {rows}
                  </TableBody>
                </Table>
              </div>
              <div className="flex items-center justify-end gap-5">
                {/* <Pagination
                  page={currentPage}
                  onChange={(e) => {
                    setCurrentPage(e);
                    setEdit(false);
                  }}
                  total={totalPages}
                  className={`mt-5 ${
                    ""
                    // DueDateError || actionItemsError ? "cursor-not-allowed" : ""
                  }`}
                  disabled={DueDateError || actionItemsError}
                /> */}
                <Tooltip
                  multiline
                  w={200}
                  radius={"md"}
                  withArrow
                  transitionProps={{ duration: 200 }}
                  label={
                    !selectScope?.solved ? (
                      <span className="capitalize flex justify-center text-center">
                        Complete Assessment First
                      </span>
                    ) : null
                  }
                  className={!selectScope?.solved ? "" : "hidden"}
                >
                  <Button
                    className={`rounded-md   ${DueDateError || actionItemsError || !selectScope?.solved
                      ? "cursor-not-allowed opacity-50"
                      : " hover:opacity-90 "
                      }`}
                    size="sm"
                    disabled={DueDateError || actionItemsError || !selectScope?.solved}
                    onClick={
                      reportLoading
                        ? ""
                        : () => {
                          getReport();
                        }
                    }
                  >
                    {reportLoading ? <Spinner /> : "Assess"}
                  </Button>
                </Tooltip>
                <Tooltip
                  multiline
                  w={220}
                  radius={"md"}
                  withArrow
                  transitionProps={{ duration: 200 }}
                  label={
                    DueDateError || actionItemsError ? (
                      <span className="capitalize flex justify-center">
                        the count of action items must equal Due Date items.
                      </span>
                    ) : null
                  }
                  className={DueDateError || actionItemsError ? "" : "hidden"}
                >
                  <Button
                    className={` ${DueDateError || actionItemsError || selectScope?.solved
                      ? "cursor-not-allowed opacity-50"
                      : ""
                      }`}
                    disabled={DueDateError || actionItemsError || selectScope?.solved}
                    onClick={
                      postLoading
                        ? ""
                        : () => {
                          collectData();
                        }
                    }
                  >
                    {postLoading ? <Spinner /> : "Save"}
                  </Button>
                </Tooltip>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
