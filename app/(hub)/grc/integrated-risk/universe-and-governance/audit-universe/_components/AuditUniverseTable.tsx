import {
  Table,
  TableBody,
  TableHead,
  TableHeader,
  TableRow
} from "@/components/ui/table";
import { AuditUniverseRow } from "./AuditUniverseRow";
import { AuditEntity } from "./types";

interface AuditUniverseTableProps {
  data: AuditEntity[];
}

export function AuditUniverseTable({ data }: AuditUniverseTableProps) {
  return (
    <div className="border border-[#7e7e7e]">
      <Table>
        <TableHeader>
          <TableRow className="bg-[#F6F7F9]">
            <TableHead className="font-semibold text-gray-700">ENTITY ID</TableHead>
            <TableHead className="font-semibold text-gray-700">AUDITABLE ENTITY</TableHead>
            <TableHead className="font-semibold text-gray-700">PROCESS</TableHead>
            <TableHead className="font-semibold text-gray-700">BUSINESS UNIT</TableHead>
            <TableHead className="font-semibold text-gray-700">LOCATION</TableHead>
            <TableHead className="font-semibold text-gray-700">LINKED RISKS</TableHead>
            <TableHead className="font-semibold text-gray-700">RISK LEVEL</TableHead>
            <TableHead className="font-semibold text-gray-700">LAST AUDIT</TableHead>
            <TableHead className="font-semibold text-gray-700">NEXT DUE</TableHead>
            <TableHead className="font-semibold text-gray-700">COVERAGE STATUS</TableHead>
            <TableHead className="font-semibold text-gray-700">ACTIONS</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {data.map((item, index) => (
            <AuditUniverseRow key={`${item.id}-${index}`} item={item} index={index} />
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
