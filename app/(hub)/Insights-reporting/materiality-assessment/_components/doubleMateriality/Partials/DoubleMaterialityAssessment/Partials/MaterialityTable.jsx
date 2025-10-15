"use client"

import { MultiSelect } from "@/components/Multiselect";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Spinner } from "@/components/ui/spinner";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { TagsInput } from "@/components/ui/tags-input";
import { useDoubleMateriality } from "@/context/DoubleMaterialityContext";
import { cn } from "@/lib/utils";
import priorityLevelColor from "@/lib/utils/priorityLevel";
import axios from "axios";
import _ from "lodash";
import { useEffect, useState } from "react";
import { GoDotFill } from "react-icons/go";



export default function MaterialityTable({
  data,
  onSelectItem,
  setSelectedItems,
}) {
  const [selection, setSelection] = useState(["0"]);
  const [currentPage, setCurrentPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [assignees, setAssignees] = useState([]);
  const [assigneesArray, setAssigneesArray] = useState([]);

  const {
    propertyLevelMap,
    handleScoreInputChange,
    handleSubmitChanges,
    handleSelect,
    postLoading,
    handleComments,
  } = useDoubleMateriality();

  useEffect(() => {
    const initialSelectedIds = data
      .filter((item) => item?.selected)
      .map((item) => item.id);
    setSelection(initialSelectedIds);
    setSelectedItems(initialSelectedIds);
  }, [data.length > 0 ? true : false]);
  const toggleRow = (id) => {
    setSelection((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id]
    );
    onSelectItem(id);
  };

  const chunkedData = _.chunk(data, rowsPerPage);
  const totalPages = chunkedData.length || 0;
  const currentData = chunkedData[Math.min(currentPage, totalPages) - 1] || [];

  const assigneesData = async () => {
    try {
      const response = await axios.get(`${process.env.NEXT_PUBLIC_AUTH_URL}/organizations/current/users?limit=100000`,
        {
          headers: {
            Authorization: `Bearer ${process.env.NEXT_PUBLIC_TOKEN}`,
          },
        }
      );

      setAssigneesArray(response.data.users);
      const uniqueNames = [
        ...new Set(response.data.users.map((item) => item.name)),
      ];
      setAssignees(uniqueNames);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    assigneesData();
  }, []);

  const rows = currentData.map((item) => {
    // owner is an ids ['1','2']

    // assignees [{value: '18', label: {id: 103, name: 'Shaimaa Aboubakr'}},{value: '18', label: {id: 103, name: 'Shaimaa Aboubakr'}},....]
    const ownerStrings = item.owner?.map((o) => o?.name);
    const defaultAssignees = ownerStrings
      .map((name) => assigneesArray.find((item) => item?.name === name)?.name)
      .filter(Boolean);

    return (
      <TableRow
        key={item.id}
        className={cn(
          "font-bold text-gray-600",
          selection.includes(item.id) && "bg-[#07838F1A]"
        )}
      >
        <TableCell>
          <Checkbox
            checked={item?.selected || selection.includes(item.id)}
            onCheckedChange={(checked) => {
              toggleRow(item.id);
              handleScoreInputChange(
                item.id,
                "selected",
                checked ? true : false,
                "double"
              );
              handleSelect(item.id, "selected", checked, "double");
            }}
            className="accent-[#07838F]"
          />
        </TableCell>
        <TableCell>{item.uid}</TableCell>
        <TableCell>{item.name}</TableCell>
        <TableCell className="text-center">{item.Category}</TableCell>

        <TableCell className="text-center">
          <Input
            type="number"
            className="w-24 text-center bg-gray-200 dark:bg-[#2d2d2d] dark:text-white dark:border-gray-700"
            value={item.Financial_Score}
            onChange={(e) => {
              const value = Math.max(0, Math.min(Number(e.target.value), 100));
              handleScoreInputChange(
                item.id,
                "Financial_Score",
                value,
                "double"
              );
            }}
          />
        </TableCell>

        <TableCell className="text-center">
          <Input
            type="number"
            className="w-24 text-center bg-gray-200 dark:bg-[#2d2d2d] dark:text-white dark:border-gray-700"
            value={item.Impact_Score}
            onChange={(e) => {
              const value = Math.max(0, Math.min(Number(e.target.value), 100));
              handleScoreInputChange(item.id, "Impact_Score", value, "double");
            }}
          />
        </TableCell>

        <TableCell className="text-center">{item.Total_Impact}</TableCell>

        <TableCell className="text-center">
          <Input
            type="number"
            className="w-24 text-center bg-gray-200 dark:bg-[#2d2d2d] dark:text-white dark:border-gray-700"
            value={item.Importance}
            onChange={(e) => {
              const value = Math.max(0, Math.min(Number(e.target.value), 100));
              handleScoreInputChange(item.id, "Importance", value, "double");
            }}
          />
        </TableCell>

        <TableCell>
          <Badge
            className={cn(
              "flex items-center rounded-full h-full w-full text-[15px] justify-center gap-1 font-bold px-16",
            )}
            style={{
              backgroundColor: priorityLevelColor(propertyLevelMap[item.Priority]) + '18',
              color: priorityLevelColor(propertyLevelMap[item.Priority])
            }}
          >
            <GoDotFill />
            <span>{propertyLevelMap[item.Priority]}</span>
          </Badge>
        </TableCell>

        <TableCell>
          <TagsInput
            placeholder="Press Enter to add item"
            clearable
            title="Comments"
            onChange={(e) => handleComments(item.id, "Comments", e, "double")}
            defaultValue={item.Comments ? item.Comments : []}
          />
        </TableCell>

        <TableCell>
          {assignees.length == 0 ? (
            <>
              <Spinner className="ml-2 text-white size-5" />
            </>
          ) : (
            <MultiSelect
              onChange={(selectedNames) => {
                const selectedIds = selectedNames.map((name) =>
                  assigneesArray.find((item) => item.name === name)
                ).filter(Boolean); // Remove any undefined values
                handleComments(item.id, "owner", selectedIds, "double");
              }}
              placeholder="Select Owner"
              data={assignees.map(name => ({ value: name, label: name })) || []}
              value={defaultAssignees || []}
            />
          )}
        </TableCell>
      </TableRow>
    );
  });

  return (
    <div className=" mt-7">
      <div className="min-w-[800px] overflow-x-auto">
        <Table className="border border-border">
          <TableHeader className="pb-6 text-base font-bold text-center border-b-2 border-[#07838F] text-[#07838F]">
            <TableRow>
              <TableHead className="w-10"></TableHead>
              <TableHead  className="font-bold">
                <br />
                <br />
                UID
              </TableHead>
              <TableHead  className="font-bold">
                <br />
                <br />
                Topic
              </TableHead>
              <TableHead className="text-center font-bold">
                <br />
                <br />
                Category
              </TableHead>
              <TableHead className="text-center min-w-[200px] font-bold">
                <br />
                <br />
                Financial Impact
              </TableHead>
              <TableHead className="text-center relative min-w-[200px] font-bold">
                <span className="w-[599px]  absolute -left-[200px] text-black dark:text-white -top-0 z-10 text-center border-b-[1px] block py-5">
                  Impact to Business
                </span>
                <br />
                <br />
                Impact to People/ Planet
              </TableHead>
              <TableHead className="text-center min-w-[200px] font-bold">
                <br />
                <br />
                Total Impact to Business
              </TableHead>
              <TableHead className="text-center h-[140px] min-w-[200px] relative font-bold">
                <span className="w-[200px] absolute left-0 text-black dark:text-white -top-0 z-50 text-center border-b-[1px] block py-5">
                  Impact to Stakeholder
                </span>
                <br />
                <br />
                Importance to Stakeholder
              </TableHead>
              <TableHead className="text-center relative min-w-[200px] font-bold">
                <span className="w-[199px] absolute left-0 text-black dark:text-white -top-0 z-50 text-center border-b-[1px] block py-5">
                  Materiality Calculation
                </span>
                <br />
                <br />
                Overall Materiality
              </TableHead>
              <TableHead className="text-center min-w-[250px] font-bold">
                <br />
                <br />
                Comments
              </TableHead>
              <TableHead className="text-center min-w-[250px] font-bold">
                <br />
                <br />
                Owner
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>{rows}</TableBody>
        </Table>
      </div>

      <Button
        onClick={() => handleSubmitChanges("double")}
        disabled={postLoading}
        className={cn(
          "flex-1 ml-auto mr-2 mt-5 flex gap-2 items-center justify-center text-white py-2 px-4 text-center",
          postLoading ? "cursor-not-allowed bg-gray-400" : "bg-[#07838F] hover:bg-[#07848fd3]"
        )}
      >
        Save Changes
        {postLoading && <Spinner className="ml-2 text-white size-4" />}
      </Button>

      <div className="flex justify-between mt-4 items-center">
        <div className="flex flex-col gap-2">
          <label className="text-sm font-medium">Rows Per Page</label>
          <Select value={String(rowsPerPage)} onValueChange={(value) => setRowsPerPage(Number(value))}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Select Rows Per Page" />
            </SelectTrigger>
            <SelectContent className="bg-white dark:bg-[#2d2d2d] dark:text-white">
              <SelectItem value="10">10</SelectItem>
              <SelectItem value="20">20</SelectItem>
              <SelectItem value="50">50</SelectItem>
              <SelectItem value="100">100</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <Pagination>
          <PaginationContent>
            <PaginationItem>
              <PaginationPrevious
                onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                className={currentPage === 1 ? "pointer-events-none opacity-50" : "cursor-pointer"}
              />
            </PaginationItem>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
              <PaginationItem key={page}>
                <PaginationLink
                  onClick={() => setCurrentPage(page)}
                  isActive={page === currentPage}
                  className="cursor-pointer"
                >
                  {page}
                </PaginationLink>
              </PaginationItem>
            ))}
            <PaginationItem>
              <PaginationNext
                onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                className={currentPage === totalPages ? "pointer-events-none opacity-50" : "cursor-pointer"}
              />
            </PaginationItem>
          </PaginationContent>
        </Pagination>
      </div>
    </div>
  );
}
