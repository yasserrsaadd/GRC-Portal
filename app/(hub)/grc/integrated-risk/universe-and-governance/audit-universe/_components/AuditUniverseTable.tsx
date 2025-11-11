import {
  Table,
  TableBody,
  TableHead,
  TableHeader,
  TableRow
} from "@/components/ui/table";
import { AuditUniverseRow } from "./AuditUniverseRow";
import type { AuditEntity } from "./types";

interface AuditUniverseTableProps {
  data: AuditEntity[];
  onView?: (entity: AuditEntity) => void;
  onEdit?: (entity: AuditEntity) => void;
  onDelete?: (entity: AuditEntity) => void;
}

export function AuditUniverseTable({ data, onView, onEdit, onDelete }: AuditUniverseTableProps) {

  const headerData = [
    "ENTITY ID",
    "AUDITABLE ENTITY",
    "PROCESS",
    "BUSINESS UNIT",
    "LOCATION",
    "LINKED RISKS",
    "RISK LEVEL",
    "LAST AUDIT",
    "NEXT DUE",
    "COVERAGE STATUS",
    "ACTIONS",
  ]

  return (
    <div className="border border-[#E8E7EA] rounded-lg overflow-hidden">
      <Table>
        <TableHeader>
          <TableRow className="bg-[#f5f4f5] border-[#E8E7EA]">
            {headerData.map((item, index) => (<TableHead className="font-semibold text-[#433F59]" key={index} >{item}</TableHead>))}
          </TableRow>
        </TableHeader>
        <TableBody>
          {data.map((item, index) => (
            <AuditUniverseRow
              key={`${item.id}-${index}`}
              item={item}
              index={index}
              onView={onView}
              onEdit={onEdit}
              onDelete={onDelete}
            />
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
