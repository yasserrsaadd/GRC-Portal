import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useState } from "react";
import { IoAddCircleOutline } from "react-icons/io5";
import { MdDelete, MdEdit } from "react-icons/md";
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

  const headerColors = [
    "#298BEDC4",
    "#70D162AB",
    "#FFAB07B5",
    "#FF9990",
    "#8B32E463",
  ];

  const addColumn = () => {
    const newColumnHeader = `New Column ${headers.length}`;
    setHeaders((prevHeaders) => [...prevHeaders, newColumnHeader]);
    setRows((prevRows) =>
      prevRows.map((row) => ({
        ...row,
        roles: [...row.roles, ""],
      }))
    );
  };

  const addRow = () => {
    const newRow = {
      task: `New Task ${rows.length + 1}`,
      roles: Array(headers.length - 1).fill(""),
    };
    setRows((prevRows) => [...prevRows, newRow]);
  };

  // Modal state management
  const [modalOpened, setModalOpened] = useState(false);
  const [editableHeaders, setEditableHeaders] = useState(headers); // State to store editable headers
  const [editableRows, setEditableRows] = useState(
    rows.map((row) => row.task)
  ); // State to store editable row tasks

  // State to track whether delete buttons should be visible
  const [showDeleteButtons, setShowDeleteButtons] = useState(false);

  // Function to handle opening the modal
  const handleEditClick = () => {
    setEditableHeaders(headers);
    setEditableRows(rows.map((row) => row.task));
    setModalOpened(true);
  };

  // Function to handle text input change for headers
  const handleHeaderChange = (index, value) => {
    const updatedHeaders = [...editableHeaders];
    updatedHeaders[index] = value;
    setEditableHeaders(updatedHeaders);
  };

  // Function to handle text input change for row tasks
  const handleRowTaskChange = (index, value) => {
    const updatedRows = [...editableRows];
    updatedRows[index] = value;
    setEditableRows(updatedRows);
  };

  // Function to save the new content to the headers and rows
  const handleSave = () => {
    setHeaders(editableHeaders);
    setRows((prevRows) =>
      prevRows.map((row, index) => ({
        ...row,
        task: editableRows[index],
      }))
    );
    setModalOpened(false);
  };

  // Function to delete a column
  const deleteColumn = (columnIndex) => {
    const updatedHeaders = headers.filter(
      (_, index) => index !== columnIndex
    );
    const updatedRows = rows.map((row) => ({
      ...row,
      roles: row.roles.filter((_, index) => index !== columnIndex - 1),
    }));
    setHeaders(updatedHeaders);
    setRows(updatedRows);
  };

  // Function to delete a row
  const deleteRow = (rowIndex) => {
    const updatedRows = rows.filter((_, index) => index !== rowIndex);
    setRows(updatedRows);
  };

  // Toggle visibility of delete buttons
  const toggleDeleteButtons = () => {
    setShowDeleteButtons(!showDeleteButtons);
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
                {/* Empty Header with Edit and Delete Icons */}
                <TableHead className="p-3 bg-transparent border border-gray-300 dark:border-gray-600 text-center w-[120px]">
                  <div className="flex justify-center items-center space-x-2">
                    <button onClick={handleEditClick}>
                      <MdEdit className="text-[#00C0A9] h-6 w-6 cursor-pointer" />
                    </button>
                    <MdDelete
                      className="text-[#00C0A9] h-6 w-6 cursor-pointer"
                      onClick={toggleDeleteButtons}
                    />
                  </div>
                </TableHead>
                {headers.slice(1).map((header, index) => (
                  <TableHead
                    key={index}
                    className="text-white text-center align-middle relative w-[100px] h-[100px] border border-gray-300 dark:border-gray-600"
                    style={{
                      backgroundColor: headerColors[index] || "#CCCCCC",
                    }}
                  >
                    {header}
                    {/* Conditionally render delete button */}
                    {showDeleteButtons && (
                      <MdDelete
                        className="absolute top-1 right-1 text-red-600 cursor-pointer"
                        onClick={() => deleteColumn(index + 1)}
                      />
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
                    {row.task}
                    {/* Conditionally render delete button */}
                    {showDeleteButtons && (
                      <MdDelete
                        className="absolute top-1 right-1 text-red-600 cursor-pointer"
                        onClick={() => deleteRow(rowIndex)}
                      />
                    )}
                  </TableCell>
                  {row.roles.map((role, colIndex) => (
                    <TableCell
                      key={colIndex}
                      className="p-3 text-center align-middle w-[150px] h-[80px] border border-gray-300 dark:border-gray-600"
                    >
                      {role}
                    </TableCell>
                  ))}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>

        {/* Add Column Button */}
        <button className="flex justify-start ml-4" onClick={addColumn}>
          <IoAddCircleOutline className="text-[#00C0A9] h-6 w-6" />
        </button>
      </div>

      {/* Add Row Button */}
      <div className="flex justify-start mt-4">
        <button onClick={addRow}>
          <IoAddCircleOutline className="text-[#00C0A9] h-6 w-6" />
        </button>
      </div>

      {/* Dialog for editing headers and row tasks */}
      <Dialog open={modalOpened} onOpenChange={setModalOpened}>
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto bg-white dark:bg-[#3d3d3d]">
          <DialogHeader>
            <DialogTitle>Edit Headers and Row Tasks</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <h3 className="font-bold">Edit Column Headers</h3>
            {editableHeaders.map((header, index) => (
              <div key={index} className="space-y-2">
                <Label htmlFor={`header-${index}`}>Header {index}</Label>
                <Input
                  id={`header-${index}`}
                  value={header}
                  onChange={(event) =>
                    handleHeaderChange(index, event.target.value)
                  }
                  placeholder={`Header ${index}`}
                />
              </div>
            ))}
            <h3 className="font-bold mt-6">Edit Row Tasks</h3>
            {editableRows.map((task, index) => (
              <div key={index} className="space-y-2">
                <Label htmlFor={`task-${index}`}>Task {index}</Label>
                <Input
                  id={`task-${index}`}
                  value={task}
                  onChange={(event) =>
                    handleRowTaskChange(index, event.target.value)
                  }
                  placeholder={`Task ${index}`}
                />
              </div>
            ))}
          </div>

          <Button onClick={handleSave} className="mt-4 bg-[#00C0A9] text-white hover:bg-[#00a896]">
            Save
          </Button>
        </DialogContent>
      </Dialog>
    </div>
  );
}
