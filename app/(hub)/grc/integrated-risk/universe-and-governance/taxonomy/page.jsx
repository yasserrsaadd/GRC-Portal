'use client';

import { Plus } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useAlertActions } from "@/context/alert-context";
import { ESGRiskTaxonomyData } from "./_components/data";

export default function ESGRiskTaxonomy() {
  const [taxonomyData, setTaxonomyData] = useState(ESGRiskTaxonomyData);
  const [editingCell, setEditingCell] = useState(null); // { type: 'column'|'header'|'point', itemId, groupIndex, pointIndex }
  const { addAlert } = useAlertActions();
  const saveTimeoutRef = useRef(null);
  const lastSavedData = useRef(JSON.stringify(ESGRiskTaxonomyData));

  // Auto-save every 3 seconds if data changed
  useEffect(() => {
    const currentData = JSON.stringify(taxonomyData);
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
  }, [taxonomyData]);

  const handleAutoSave = () => {
    lastSavedData.current = JSON.stringify(taxonomyData);
    // Here you can add API call to save data
    console.log("Auto-saved:", taxonomyData);
  };

  // Update column name
  const handleColumnNameChange = (itemId, newName) => {
    if (!newName.trim()) {
      // If empty, delete the column
      if (taxonomyData.length > 1) {
        setTaxonomyData(prev => prev.filter(item => item.id !== itemId));
        addAlert({ type: "info", title: "Column Removed", description: "Empty column was removed", duration: 2000 });
      } else {
        addAlert({ type: "error", title: "Cannot Delete", description: "Must have at least one column", duration: 2000 });
      }
      setEditingCell(null);
      return;
    }
    setTaxonomyData(prev =>
      prev.map(item =>
        item.id === itemId ? { ...item, name: newName } : item
      )
    );
  };

  // Update group header
  const handleHeaderChange = (itemId, groupIndex, newHeader) => {
    if (!newHeader.trim()) {
      // If empty, delete the row
      if (taxonomyData[0].groups.length > 1) {
        setTaxonomyData(prev =>
          prev.map(item => ({
            ...item,
            groups: item.groups.filter((_, idx) => idx !== groupIndex)
          }))
        );
        addAlert({ type: "info", title: "Row Removed", description: "Empty row was removed", duration: 2000 });
      } else {
        addAlert({ type: "error", title: "Cannot Delete", description: "Must have at least one row", duration: 2000 });
      }
      setEditingCell(null);
      return;
    }
    setTaxonomyData(prev =>
      prev.map(item => {
        if (item.id === itemId) {
          const updatedGroups = [...item.groups];
          updatedGroups[groupIndex] = {
            ...updatedGroups[groupIndex],
            header: newHeader
          };
          return { ...item, groups: updatedGroups };
        }
        return item;
      })
    );
  };

  // Update point text
  const handlePointChange = (itemId, groupIndex, pointIndex, newValue) => {
    if (!newValue.trim()) {
      // If empty, delete the point
      setTaxonomyData(prev =>
        prev.map(item => {
          if (item.id === itemId) {
            const updatedGroups = [...item.groups];
            updatedGroups[groupIndex] = {
              ...updatedGroups[groupIndex],
              points: updatedGroups[groupIndex].points.filter((_, idx) => idx !== pointIndex)
            };
            return { ...item, groups: updatedGroups };
          }
          return item;
        })
      );
      setEditingCell(null);
      return;
    }
    setTaxonomyData(prev =>
      prev.map(item => {
        if (item.id === itemId) {
          const updatedGroups = [...item.groups];
          const updatedPoints = [...updatedGroups[groupIndex].points];
          updatedPoints[pointIndex] = newValue;
          updatedGroups[groupIndex] = {
            ...updatedGroups[groupIndex],
            points: updatedPoints
          };
          return { ...item, groups: updatedGroups };
        }
        return item;
      })
    );
  };

  // Add new column
  const handleAddColumn = () => {
    const newColumn = {
      id: taxonomyData.length + 1,
      name: `New Category ${taxonomyData.length + 1}`,
      groups: taxonomyData[0].groups.map((_, idx) => ({
        header: `New Header ${idx + 1}`,
        points: ["New point"]
      }))
    };
    setTaxonomyData(prev => [...prev, newColumn]);
    addAlert({ type: "success", title: "Column Added", description: "New column added successfully", duration: 2000 });
  };

  // Add new row (group) to all columns
  const handleAddRow = () => {
    setTaxonomyData(prev =>
      prev.map(item => ({
        ...item,
        groups: [
          ...item.groups,
          {
            header: "New Header",
            points: ["New point"]
          }
        ]
      }))
    );
    addAlert({ type: "success", title: "Row Added", description: "New row added successfully", duration: 2000 });
  };

  // Add point to specific group
  const handleAddPoint = (itemId, groupIndex) => {
    setTaxonomyData(prev =>
      prev.map(item => {
        if (item.id === itemId) {
          const updatedGroups = [...item.groups];
          updatedGroups[groupIndex] = {
            ...updatedGroups[groupIndex],
            points: [...updatedGroups[groupIndex].points, "New point"]
          };
          return { ...item, groups: updatedGroups };
        }
        return item;
      })
    );
  };

  // Handle blur to save and disable editing
  const handleBlur = () => {
    setEditingCell(null);
    handleAutoSave();
  };

  // Check if a cell is being edited
  const isEditing = (type, itemId, groupIndex = null, pointIndex = null) => {
    if (!editingCell) return false;
    return (
      editingCell.type === type &&
      editingCell.itemId === itemId &&
      editingCell.groupIndex === groupIndex &&
      editingCell.pointIndex === pointIndex
    );
  };

  // Handle double click to enable editing
  const handleDoubleClick = (type, itemId, groupIndex = null, pointIndex = null) => {
    setEditingCell({ type, itemId, groupIndex, pointIndex });
  };

  return (
    <div className="flex flex-col items-end">
      <div className="w-full flex items-center justify-end py-5 px-3 gap-2">
        <Button
          onClick={handleAddColumn}
          className="bg-[#07838F] hover:bg-[#065e68] text-white rounded-lg flex items-center gap-2"
        >
          <Plus size={16} />
          Add Column
        </Button>
      </div>

      <div className="w-full overflow-x-auto">
        <table className="table-fixed rounded-lg border-2 border-[#9C9C9C] w-full min-w-max">
          <thead className="bg-[#c9c7c7] border-2 border-[#9C9C9C] text-black">
            <tr>
              {taxonomyData.map((item) => (
                <th
                  key={item.id}
                  className="border-2 border-[#9C9C9C] text-center py-2 px-4 min-w-[250px]"
                >
                  {isEditing('column', item.id) ? (
                    <Input
                      value={item.name}
                      onChange={(e) => handleColumnNameChange(item.id, e.target.value)}
                      onBlur={handleBlur}
                      autoFocus
                      className="text-center font-bold bg-white"
                      placeholder="Column name (delete text to remove)"
                    />
                  ) : (
                    <div
                      className="cursor-pointer hover:bg-gray-200 dark:hover:bg-gray-600 px-2 py-1 rounded transition-colors"
                      onDoubleClick={() => handleDoubleClick('column', item.id)}
                      title="Double click to edit (clear text to delete)"
                    >
                      {item.name}
                    </div>
                  )}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {taxonomyData[0].groups.map((_, groupIndex) => (
              <tr
                key={groupIndex}
                className="border-2 border-[#9C9C9C] hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
              >
                {taxonomyData.map((item) => (
                  <td
                    key={item.id}
                    className="border-2 border-[#9C9C9C] px-4 py-3 align-top"
                  >
                    <div className="mb-3">
                      {isEditing('header', item.id, groupIndex) ? (
                        <Input
                          value={item.groups[groupIndex]?.header}
                          onChange={(e) =>
                            handleHeaderChange(item.id, groupIndex, e.target.value)
                          }
                          onBlur={handleBlur}
                          autoFocus
                          className="font-bold"
                          placeholder="Header (delete text to remove row)"
                        />
                      ) : (
                        <div
                          className="font-bold cursor-pointer hover:bg-gray-200 dark:hover:bg-gray-700 px-2 py-1 rounded transition-colors"
                          onDoubleClick={() => handleDoubleClick('header', item.id, groupIndex)}
                          title="Double click to edit (clear text to delete)"
                        >
                          {groupIndex + 1}. {item.groups[groupIndex]?.header}
                        </div>
                      )}
                    </div>
                    <ul className="space-y-2">
                      {item.groups[groupIndex]?.points.map((point, pointIndex) => (
                        <li key={pointIndex} className="flex items-start gap-2">
                          <span className="mt-2 text-gray-600 dark:text-gray-400">•</span>
                          <div className="flex-1">
                            {isEditing('point', item.id, groupIndex, pointIndex) ? (
                              <Input
                                value={point}
                                onChange={(e) =>
                                  handlePointChange(
                                    item.id,
                                    groupIndex,
                                    pointIndex,
                                    e.target.value
                                  )
                                }
                                onBlur={handleBlur}
                                autoFocus
                                placeholder="Point text (delete to remove)"
                              />
                            ) : (
                              <div
                                className="cursor-pointer hover:bg-gray-200 dark:hover:bg-gray-700 px-2 py-1 rounded transition-colors"
                                onDoubleClick={() =>
                                  handleDoubleClick('point', item.id, groupIndex, pointIndex)
                                }
                                title="Double click to edit (clear text to delete)"
                              >
                                {point}
                              </div>
                            )}
                          </div>
                        </li>
                      ))}
                      <li>
                        <Button
                          size="sm"
                          variant="outline"
                          className="text-[#07838F] border-[#07838F] hover:bg-[#07838F] hover:text-white mt-2 transition-colors"
                          onClick={() => handleAddPoint(item.id, groupIndex)}
                        >
                          <Plus size={14} className="mr-1" />
                          Add Point
                        </Button>
                      </li>
                    </ul>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="w-full flex items-center justify-start py-5 px-3 gap-2">
        <Button
          onClick={handleAddRow}
          className="bg-[#07838F] hover:bg-[#065e68] text-white rounded-lg flex items-center gap-2"
        >
          <Plus size={16} />
          Add Row
        </Button>
      </div>

    </div>
  );
}
