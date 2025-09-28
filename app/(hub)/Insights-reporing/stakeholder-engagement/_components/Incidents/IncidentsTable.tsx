"use client"
import * as React from "react"
import { createColumnHelper } from "@tanstack/react-table"
import { DataTable } from "../common/data-table"
import { Button } from "@/components/common"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { FaEye, FaPlus } from "react-icons/fa"
import { Interaction } from "@/lib/types/stakeholder.types"
import { impactStyles, priorityStyles, statusStyles } from "../../utils/styles"
import Loading from "../common/loading"
import InteractionDetails from "../common/InteractionDetails"

// API client using environment variables
const API_URL = process.env.NEXT_PUBLIC_S3_URL;
const AUTH_TOKEN = process.env.NEXT_PUBLIC_TOKEN;

// const DATA = [
//   { uid: 1, title: "Interaction", category: "general-inquiry", status: "investigating", priority: "Low", impact: "high", team: "it-security", location: "UK", regulatory: "DORA", date: "2025-09-20" }
//   , { uid: 2, title: "Interaction", category: "general-inquiry", status: "open", priority: "Low", impact: "high", team: "it-security", location: "UK", regulatory: "DORA", date: "2025-09-20" }
//   , { uid: 3, title: "Interaction", category: "general-inquiry", status: "closed", priority: "Low", impact: "high", team: "it-security", location: "UK", regulatory: "DORA", date: "2025-09-20" }
//   , { uid: 4, title: "Interaction", category: "general-inquiry", status: "investigating", priority: "Low", impact: "high", team: "it-security", location: "UK", regulatory: "DORA", date: "2025-09-20" }
//   , { uid: 5, title: "Interaction", category: "general-inquiry", status: "investigating", priority: "Low", impact: "high", team: "it-security", location: "UK", regulatory: "DORA", date: "2025-09-20" },
//   { uid: 6, title: "Interaction", category: "general-inquiry", status: "investigating", priority: "Low", impact: "high", team: "it-security", location: "UK", regulatory: "DORA", date: "2025-09-20" },
//   { uid: 7, title: "Interaction", category: "general-inquiry", status: "investigating", priority: "Low", impact: "high", team: "it-security", location: "UK", regulatory: "DORA", date: "2025-09-20" }
// ]

// const columnHelper = createColumnHelper()

// const columns = [
//   columnHelper.accessor("uid", {
//     header: () => "UID",
//     cell: (info) => <span className="font-medium">
//       I-{String(info.getValue()).padStart(3, '0')}
//     </span>
//   }),
//   columnHelper.accessor("title", {
//     header: () => "Title",
//     cell: (info) => info.getValue()
//   }),
//   columnHelper.accessor("category", {
//     header: () => "Category",
//     cell: (info) => info.getValue()
//   }),
//   columnHelper.accessor("status", {
//     header: () => "Status",
//     cell: (info) => info.getValue()
//   }),
//   columnHelper.accessor("priority", {
//     header: () => "Priority",
//     cell: (info) => info.getValue()
//   }),
//   columnHelper.accessor("impact", {
//     header: () => "Impact",
//     cell: (info) => info.getValue()
//   }),
//   columnHelper.accessor("team", {
//     header: () => "Team",
//     cell: (info) => info.getValue()
//   }),
//   columnHelper.accessor("location", {
//     header: () => "Location",
//     cell: (info) => info.getValue()
//   }),
//   columnHelper.accessor("regulatory", {
//     header: () => "Regulatory",
//     cell: (info) => info.getValue()
//   }),
//   columnHelper.accessor("date", {
//     header: () => "Date",
//     cell: (info) => info.getValue()
//   }),
// ]

const filterConfigs = [
  {
    column: "priority",
    label: "",
    placeholder: "Priority",
    options: [
      { value: "Low", label: "Low" },
      { value: "Medium", label: "Medium" },
      { value: "High", label: "High" },
      { value: "Critical", label: "Critical" },
    ],
  },
  {
    column: "status",
    label: "",
    placeholder: "Status",
    options: [
      { value: "reported", label: "Reported" },
      { value: "under-review", label: "Under Review" },
      { value: "investigating", label: "Investigating" },
      { value: "resolving", label: "Resolving" },
      { value: "resolved", label: "Resolved" },
      { value: "closed", label: "Closed" },
    ],
  },
]

const popUp = [
  {
    trigger: (
      <Button variant="OUTLINED" className="flex items-center gap-1 font-semibold py-1.5"><FaPlus size={12} /> Report</Button>
    ),
    content: (
      <div>
        <DialogHeader>
          <DialogTitle>Custom Title for This incidents</DialogTitle>
          <DialogDescription>
            incidents
          </DialogDescription>
        </DialogHeader>
        {/* Content*/}

        <>
          Form
        </>
      </div>
    ),
  },
  // add another dialog
]



function IncidentsTable() {
  const [isDialogOpen, setIsDialogOpen] = React.useState(false)
  const [selectedInteraction, setSelectedInteraction] = React.useState<Interaction | null>(null);
  const [isDetailsOpen, setIsDetailsOpen] = React.useState(false);
  const [isLoading, setIsLoading] = React.useState(true)
  const [error, setError] = React.useState<string | null>(null)
  const [incidents, setIncidents] = React.useState<Interaction[]>([])

  const handleCloseDialog = () => {
    setIsDialogOpen(false)
  }

  const handleExport = () => {
    console.log("export incidents");
  };


  const columnHelper = createColumnHelper<Interaction>()

  const columns = [
    columnHelper.accessor("id", {
      header: () => "UID",
      cell: (info) => {
        const index = info.row.index + 1
        return <span className="font-medium">S-{String(index).padStart(3, '0')}</span>
      }
    }),
    columnHelper.accessor("title", {
      header: () => "Title",
      cell: (info) => {
        const value = info.getValue();
        return <span className="capitalize">{value}</span>
      }
    }),
    columnHelper.accessor("category", {
      header: () => "Category",
      cell: (info) => {
        const value = info.getValue();
        return <span className="block py-1 px-6 bg-[#F2F2F7] rounded-xl text-[#565E5E] whitespace-pre-wrap capitalize text-center">{value}</span>
      }
    }),
    columnHelper.accessor("status", {
      header: () => "Status",
      cell: (info) => {
        const value = info.getValue()?.toLowerCase().trim()
        const style = statusStyles[value] || ""
        return (
          <span
            className={`flex justify-center py-1 px-6 rounded-xl capitalize whitespace-nowrap ${style} w-30`}
          >
            {value.includes("under-review") ? value.replace("-", " ") : value}
          </span>
        );
      }
    }),
    columnHelper.accessor("priority", {
      header: () => "Priority",
      cell: (info) => {
        const value = info.getValue()?.toLowerCase().trim();
        const style = priorityStyles[value] || "";

        return (
          <span
            className={`flex justify-center py-1 px-6 rounded-xl capitalize whitespace-nowrap ${style} w-30`}
          >
            {value}
          </span>
        );
      }
    }),
    columnHelper.accessor("impact", {
      header: () => "Impact",
      cell: (info) => {
        const value = info.getValue()?.toLowerCase().trim();
        const style = impactStyles[value] || "";

        return (
          <span
            className={`flex justify-center py-1 px-6 rounded-xl capitalize whitespace-nowrap ${style} w-30`}
          >
            {value}
          </span>
        );
      }
    }),
    columnHelper.accessor("team", {
      header: () => "Team",
      cell: (info) => {
        const value = info.getValue();
        return <span className="capitalize">{value}</span>
      }
    }),
    columnHelper.accessor("location", {
      header: () => "Location",
      cell: (info) => {
        const value = info.getValue();
        return <span className="capitalize">{value}</span>
      }
    }),
    columnHelper.accessor("regulatory", {
      header: () => "Regulatory",
      cell: (info) => {
        const value = info.getValue();
        return <span className="py-1 px-6 rounded-xl bg-[#218D39] text-white uppercase">{value}</span>
      }
    }),
    columnHelper.accessor("createdAt", {
      header: () => "Date",
      cell: (info) => {
        const date = info.getValue();
        return date ? date.split("T")[0] : ""
      }
    }),
    columnHelper.display({
      id: "action",
      header: () => "",
      cell: (info) => (
        <Button
          variant="ghost"
          className="p-0"
          onClick={() => {
            setSelectedInteraction(info.row.original);
            setIsDetailsOpen(true);
          }}
        >
          <FaEye size={16} className="text-blue-500" />
        </Button>
      )
    }),
  ]

  React.useEffect(() => {
    const fetchInteractions = async () => {
      try {
        setIsLoading(true)
        const response = await fetch(`${API_URL}/stakeholder-interactions/incidents`, {
          headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${AUTH_TOKEN}`
          }
        })

        if (!response.ok) {
          throw new Error("Faild to fetch data")
        }
        const result = await response.json()
        // console.log(result);

        setIncidents(result)
        setError(null)
      } catch (error) {
        setError("Faild to fetch data try again")
        console.error("Error fetching interactions:", error)
      } finally {
        setIsLoading(false)
      }
    }

    fetchInteractions()
  }, [])

  return (
    <>
      {isLoading ? <Loading /> : <>

        <DataTable columns={columns} data={incidents} filterConfigs={filterConfigs} dialogs={popUp} onExport={handleExport} />
        {/* Details Modal*/}
        <Dialog open={isDetailsOpen} onOpenChange={setIsDetailsOpen}>
          <DialogContent className="max-w-[90%] sm:max-w-lg md:max-w-xl lg:max-w-2xl xl:max-w-3xl bg-white dark:bg-[#161616]">
            <DialogHeader>
              <DialogTitle className="py-3 border-b border-subtle">
                Interaction Details
              </DialogTitle>
              {/* <DialogDescription>
          </DialogDescription> */}
            </DialogHeader>
            <InteractionDetails data={selectedInteraction} onClose={() => setIsDetailsOpen(false)} />
          </DialogContent>
        </Dialog>
      </>}
    </>
  )
}

export default IncidentsTable