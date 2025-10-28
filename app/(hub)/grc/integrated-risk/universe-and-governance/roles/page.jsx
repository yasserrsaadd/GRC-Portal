'use client';

import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useAlertActions } from "@/context/alert-context";
import { useEffect, useRef, useState } from "react";
import { IoAddCircleOutline } from "react-icons/io5";
import GuideModalButton from "./_components/GuideModalButton";
import Guide from "./_components/ResponsibilitiesGuide";

export default function RolesAndResponsibilities() {
  const [headers, setHeaders] = useState([
    "",
    "Board of Directors",
    "C-Suite",
    "Risk Management Team",
    "ESG Committee",
    "Department Heads",
  ]);

  const [rows, setRows] = useState([
    { task: "Strategy Approval", roles: ["", "", "", "", ""] },
    { task: "Risk Identification", roles: ["", "", "", "", ""] },
    { task: "Risk Assessment", roles: ["", "", "", "", ""] },
    { task: "Mitigation Strategy", roles: ["", "", "", "", ""] },
    { task: "Monitoring & Reporting", roles: ["", "", "", "", ""] },
  ]);

  const [editingCell, setEditingCell] = useState(null); // { type: 'header'|'task'|'role', index, rowIndex, colIndex }
  const { addAlert } = useAlertActions();
  const saveTimeoutRef = useRef(null);
  const lastSavedData = useRef(JSON.stringify({ headers, rows }));

  const headerColors = [
    "#298BEDC4",
    "#70D162AB",
    "#FFAB07B5",
    "#FF9990",
    "#8B32E463",
  ];

  // Auto-save every 3 seconds if data changed
  useEffect(() => {
    const currentData = JSON.stringify({ headers, rows });
    if (currentData !== lastSavedData.current) {
      if (saveTimeoutRef.current) {
        clearTimeout(saveTimeoutRef.current);
      }

      saveTimeoutRef.current = setTimeout(() => {
        handleAutoSave();
      }, 3000);
    }

    return () => {
      if (saveTimeoutRef.current) {
        clearTimeout(saveTimeoutRef.current);
      }
    };
  }, [headers, rows]);

  const handleAutoSave = () => {
    lastSavedData.current = JSON.stringify({ headers, rows });
    // Here you can add API call to save data
    console.log("Auto-saved:", { headers, rows });
  };

  const addColumn = () => {
    const newColumnHeader = `New Column ${headers.length}`;
    setHeaders((prevHeaders) => [...prevHeaders, newColumnHeader]);
    setRows((prevRows) =>
      prevRows.map((row) => ({
        ...row,
        roles: [...row.roles, ""],
      }))
    );
    addAlert({ type: "success", title: "Column Added", description: "New column added successfully", duration: 2000 });
  };

  const addRow = () => {
    const newRow = {
      task: `New Task ${rows.length + 1}`,
      roles: Array(headers.length - 1).fill(""),
    };
    setRows((prevRows) => [...prevRows, newRow]);
    addAlert({ type: "success", title: "Row Added", description: "New row added successfully", duration: 2000 });
  };

  // Handle header change
  const handleHeaderChange = (index, value) => {
    if (!value.trim() && index > 0) {
      // Delete column if empty (but not the first empty header)
      if (headers.length > 2) {
        const updatedHeaders = headers.filter((_, i) => i !== index);
        const updatedRows = rows.map((row) => ({
          ...row,
          roles: row.roles.filter((_, i) => i !== index - 1),
        }));
        setHeaders(updatedHeaders);
        setRows(updatedRows);
        addAlert({ type: "info", title: "Column Removed", description: "Empty column was removed", duration: 2000 });
      } else {
        addAlert({ type: "error", title: "Cannot Delete", description: "Must have at least one column", duration: 2000 });
      }
      setEditingCell(null);
      return;
    }
    const updatedHeaders = [...headers];
    updatedHeaders[index] = value;
    setHeaders(updatedHeaders);
  };

  // Handle task change
  const handleTaskChange = (rowIndex, value) => {
    if (!value.trim()) {
      // Delete row if empty
      if (rows.length > 1) {
        const updatedRows = rows.filter((_, i) => i !== rowIndex);
        setRows(updatedRows);
        addAlert({ type: "info", title: "Row Removed", description: "Empty row was removed", duration: 2000 });
      } else {
        addAlert({ type: "error", title: "Cannot Delete", description: "Must have at least one row", duration: 2000 });
      }
      setEditingCell(null);
      return;
    }
    const updatedRows = [...rows];
    updatedRows[rowIndex] = { ...updatedRows[rowIndex], task: value };
    setRows(updatedRows);
  };

  // Handle role change
  const handleRoleChange = (rowIndex, colIndex, value) => {
    const updatedRows = [...rows];
    updatedRows[rowIndex].roles[colIndex] = value;
    setRows(updatedRows);
  };

  // Check if a cell is being edited
  const isEditing = (type, index, rowIndex = null, colIndex = null) => {
    if (!editingCell) return false;
    return (
      editingCell.type === type &&
      editingCell.index === index &&
      editingCell.rowIndex === rowIndex &&
      editingCell.colIndex === colIndex
    );
  };

  // Handle double click to enable editing
  const handleDoubleClick = (type, index, rowIndex = null, colIndex = null) => {
    setEditingCell({ type, index, rowIndex, colIndex });
  };

  // Handle blur to save and disable editing
  const handleBlur = () => {
    setEditingCell(null);
    handleAutoSave();
  };

  return (
    <div className="p-5 flex flex-col">
      <div className="w-full justify-between flex items-center py-5 px-3">
        <GuideModalButton buttonText="Responsibilities Guide">
          <Guide />
        </GuideModalButton>
      </div>
      <div className="flex flex-row">
        <div className="overflow-x-auto">
          <Table className="min-w-full border-collapse table-fixed border border-gray-300 dark:border-gray-600">
            <TableHeader>
              <TableRow>
                {/* Empty Header Cell */}
                <TableHead className="p-3 bg-transparent border border-gray-300 dark:border-gray-600 text-center w-[120px]">
                  {/* Empty cell for task column */}
                </TableHead>
                {headers.slice(1).map((header, index) => (
                  <TableHead
                    key={index}
                    className="text-white text-center align-middle relative w-[150px] h-[100px] border border-gray-300 dark:border-gray-600"
                    style={{
                      backgroundColor: headerColors[index] || "#CCCCCC",
                    }}
                  >
                    {isEditing('header', index + 1) ? (
                      <Input
                        value={header}
                        onChange={(e) => handleHeaderChange(index + 1, e.target.value)}
                        onBlur={handleBlur}
                        autoFocus
                        className="text-white text-center font-bold bg-transparent border-white"
                        placeholder="Header (delete text to remove)"
                      />
                    ) : (
                      <div
                        className="cursor-pointer hover:bg-black/10 px-2 py-1 rounded transition-colors"
                        onDoubleClick={() => handleDoubleClick('header', index + 1)}
                        title="Double click to edit (clear text to delete)"
                      >
                        {header}
                      </div>
                    )}
                  </TableHead>
                ))}
              </TableRow>
            </TableHeader>
            <TableBody>
              {rows.map((row, rowIndex) => (
                <TableRow
                  key={rowIndex}
                  className={rowIndex % 2 === 0 ? "bg-white dark:bg-[#1a1a1a]" : "bg-gray-100 dark:bg-[#2a2a2a]"}
                >
                  <TableCell
                    className="p-3 bg-[#F4F4F4] dark:bg-[#2d2d2d] text-[#000000CC] dark:text-white whitespace-normal break-words font-bold text-center align-middle relative w-[120px] h-[80px] border border-gray-300 dark:border-gray-600"
                  >
                    {isEditing('task', rowIndex, rowIndex) ? (
                      <Input
                        value={row.task}
                        onChange={(e) => handleTaskChange(rowIndex, e.target.value)}
                        onBlur={handleBlur}
                        autoFocus
                        className="font-bold bg-white dark:bg-[#3d3d3d]"
                        placeholder="Task (delete text to remove)"
                      />
                    ) : (
                      <div
                        className="cursor-pointer hover:bg-gray-300 dark:hover:bg-gray-600 px-2 py-1 rounded transition-colors"
                        onDoubleClick={() => handleDoubleClick('task', rowIndex, rowIndex)}
                        title="Double click to edit (clear text to delete)"
                      >
                        {row.task}
                      </div>
                    )}
                  </TableCell>
                  {row.roles.map((role, colIndex) => (
                    <TableCell
                      key={colIndex}
                      className="p-3 text-center align-middle w-[150px] h-[80px] border border-gray-300 dark:border-gray-600"
                    >
                      {isEditing('role', colIndex, rowIndex, colIndex) ? (
                        <Input
                          value={role}
                          onChange={(e) => handleRoleChange(rowIndex, colIndex, e.target.value)}
                          onBlur={handleBlur}
                          autoFocus
                          className="text-center"
                          placeholder="Role description"
                        />
                      ) : (
                        <div
                          className="cursor-pointer hover:bg-gray-200 dark:hover:bg-gray-700 px-2 py-1 rounded transition-colors min-h-[40px] flex items-center justify-center"
                          onDoubleClick={() => handleDoubleClick('role', colIndex, rowIndex, colIndex)}
                          title="Double click to edit"
                        >
                          {role || ""}
                        </div>
                      )}
                    </TableCell>
                  ))}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>

        {/* Add Column Button */}
        <button
          className="flex justify-start ml-4 transition-transform"
          onClick={addColumn}
          title="Add new column"
        >
          <IoAddCircleOutline className="text-[#00C0A9] hover:scale-110 h-6 w-6" />
        </button>
      </div>

      {/* Add Row Button */}
      <div className="flex justify-start mt-4">
        <button
          onClick={addRow}
          className="hover:scale-110 transition-transform"
          title="Add new row"
        >
          <IoAddCircleOutline className="text-[#00C0A9] h-6 w-6" />
        </button>
      </div>
    </div>
  );
}
