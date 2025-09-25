"use client"
import * as React from "react"

import { createColumnHelper } from "@tanstack/react-table"
import { DataTable } from "../common/data-table"
import { Button } from "@/components/common"
import { DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import InteractionForm from "./InteractionForm"
import { FaPlus } from "react-icons/fa"

const DATA = [
  { uid: 1, title: "Interaction", category: "general-inquiry", status: "investigating", priority: "Low", impact: "high", team: "it-security", location: "UK", regulatory: "DORA", date: "2025-09-20" }
  , { uid: 2, title: "Interaction", category: "general-inquiry", status: "open", priority: "Low", impact: "high", team: "it-security", location: "UK", regulatory: "DORA", date: "2025-09-20" }
  , { uid: 3, title: "Interaction", category: "general-inquiry", status: "closed", priority: "Low", impact: "high", team: "it-security", location: "UK", regulatory: "DORA", date: "2025-09-20" }
  , { uid: 4, title: "Interaction", category: "general-inquiry", status: "investigating", priority: "Low", impact: "high", team: "it-security", location: "UK", regulatory: "DORA", date: "2025-09-20" }
  , { uid: 5, title: "Interaction", category: "general-inquiry", status: "investigating", priority: "Low", impact: "high", team: "it-security", location: "UK", regulatory: "DORA", date: "2025-09-20" },
  { uid: 6, title: "Interaction", category: "general-inquiry", status: "investigating", priority: "Low", impact: "high", team: "it-security", location: "UK", regulatory: "DORA", date: "2025-09-20" },
  { uid: 7, title: "Interaction", category: "general-inquiry", status: "investigating", priority: "Low", impact: "high", team: "it-security", location: "UK", regulatory: "DORA", date: "2025-09-20" }
]

const columnHelper = createColumnHelper()

const columns = [
  columnHelper.accessor("uid", {
    header: () => "UID",
    cell: (info) => <span className="font-medium">
      S-{String(info.getValue()).padStart(3, '0')}
    </span>
  }),
  columnHelper.accessor("title", {
    header: () => "Title",
    cell: (info) => info.getValue()
  }),
  columnHelper.accessor("category", {
    header: () => "Category",
    cell: (info) => info.getValue()
  }),
  columnHelper.accessor("status", {
    header: () => "Status",
    cell: (info) => info.getValue()
  }),
  columnHelper.accessor("priority", {
    header: () => "Priority",
    cell: (info) => info.getValue()
  }),
  columnHelper.accessor("impact", {
    header: () => "Impact",
    cell: (info) => info.getValue()
  }),
  columnHelper.accessor("team", {
    header: () => "Team",
    cell: (info) => info.getValue()
  }),
  columnHelper.accessor("location", {
    header: () => "Location",
    cell: (info) => info.getValue()
  }),
  columnHelper.accessor("regulatory", {
    header: () => "Regulatory",
    cell: (info) => info.getValue()
  }),
  columnHelper.accessor("date", {
    header: () => "Date",
    cell: (info) => info.getValue()
  }),
]

const filterConfigs = [
  {
    column: "priority",
    label: "",
    placeholder: "Priority",
    options: [
      { value: "Low", label: "Low" },
      { value: "Medium", label: "Medium" },
      { value: "High", label: "High" },
    ],
  },
  {
    column: "status",
    label: "",
    placeholder: "Status",
    options: [
      { value: "open", label: "Open" },
      { value: "investigating", label: "Investigating" },
      { value: "closed", label: "Closed" },
    ],
  },
]



function InteractionsTable() {
  const [isDialogOpen, setIsDialogOpen] = React.useState(false)

  const handleCloseDialog = () => {
    setIsDialogOpen(false)
  }

  const popUp = [
    {
      trigger: (
        <Button variant="OUTLINED" className="flex items-center gap-1 font-semibold py-1.5"><FaPlus size={12} /> Report</Button>
      ),
      content: (
        <div>
          <DialogHeader>
            <DialogTitle className="py-3 border-b border-subtle">Add new inteaction</DialogTitle>
            <DialogDescription>
            </DialogDescription>
          </DialogHeader>
          {/* Content*/}
          <InteractionForm onClose={handleCloseDialog} />
        </div>
      ),
      width: "max-w-[90%] sm:max-w-lg md:max-w-xl lg:max-w-2xl xl:max-w-3xl",
      open: isDialogOpen,
      onOpenChange: setIsDialogOpen,
    },
    // add another dialog
  ]

  const handleExport = () => {
    console.log("export interactions");
  };

  return (
    <DataTable columns={columns} data={DATA} filterConfigs={filterConfigs} dialogs={popUp} onExport={handleExport} />
  )
}

export default InteractionsTable