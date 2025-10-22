import { Edit, Eye, Trash } from "lucide-react"
import { useState } from "react"
import TableActions from "../auditSystem/tableactions/tableactions"

import {
    Table,
    TableBody,
    TableCell,
    TableFooter,
    TableHead,
    TableHeader,
    TableRow
} from "@/components/ui/table"

const controls = [
  { id: "E00001", name: "Reduce Carbon Emissions", type: "Preventive", effectiveness: 4, owner: "Sarah Lee", risks: 2 },
  { id: "E00002", name: "Renewable Energy Transition", type: "Preventive", effectiveness: 3, owner: "John Smith", risks: 1 },
  { id: "S00003", name: "Labor Rights Compliance", type: "Detective", effectiveness: 5, owner: "Jane Doe", risks: 3 },
  { id: "G00004", name: "Board Diversity Initiative", type: "Preventive", effectiveness: 4, owner: "Michael Chen", risks: 2 },
  { id: "F00005", name: "Financial Audit Controls", type: "Detective", effectiveness: 5, owner: "Emily Rodriguez", risks: 4 },
  { id: "IT00006", name: "Data Encryption Standards", type: "Preventive", effectiveness: 4, owner: "David Kim", risks: 3 },
  { id: "O00007", name: "Supply Chain Monitoring", type: "Detective", effectiveness: 3, owner: "Lisa Wang", risks: 5 },
  { id: "R00008", name: "Brand Reputation Management", type: "Corrective", effectiveness: 4, owner: "James Brown", risks: 2 }
]

const ControlTable = () => {
  const [searchQuery, setSearchQuery] = useState("")

  const filteredControls = controls.filter(control =>
    control.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    control.id.toLowerCase().includes(searchQuery.toLowerCase())
  )

  return (
    <div className="border border-border-strong rounded-lg overflow-hidden shadow-sm">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-[110px]">Control ID</TableHead>
            <TableHead>Control Strategy</TableHead>
            <TableHead>Type</TableHead>
            <TableHead className="text-center">Effectiveness</TableHead>
            <TableHead>Owner</TableHead>
            <TableHead className="text-center">Linked Risks</TableHead>
            <TableHead className="text-center">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {filteredControls.map((control) => (
            <TableRow key={control.id}>
              <TableCell className="font-medium">{control.id}</TableCell>
              <TableCell>{control.name}</TableCell>
              <TableCell>
                <span className="inline-flex px-2 py-1 rounded text-xs font-medium">
                  {control.type}
                </span>
              </TableCell>
              <TableCell className="text-center">
                <div className="inline-flex items-center gap-1">
                  <span className="text-lg font-bold">{control.effectiveness}</span>
                  <span className="text-xs ">/ 5</span>
                </div>
              </TableCell>
              <TableCell>{control.owner}</TableCell>
              <TableCell className="text-center">
                <span className="inline-flex px-2 py-1 rounded text-xs font-medium ">
                  {control.risks} risks
                </span>
              </TableCell>
              <TableCell className="text-center">
                <TableActions
                  actions={[
                    { label: <><Eye /> View</>, onClick: () => console.log("View", control.id) },
                    { label: <><Edit /> Edit</>, onClick: () => console.log("Edit", control.id) },
                    { label: <><Trash className="text-danger" /> Delete</>, onClick: () => console.log("Delete", control.id) }
                  ]}
                />
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
        {filteredControls.length === 0 && (
          <TableFooter>
            <TableRow>
              <TableCell colSpan={7}>
                <div className="text-center py-12">
                  <p className="">No controls found matching your search.</p>
                </div>
              </TableCell>
            </TableRow>
          </TableFooter>
        )}
      </Table>
    </div>
  )
}

export default ControlTable