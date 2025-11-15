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
    <div className="border border-border-main rounded-lg overflow-hidden">
      <Table>
        <TableHeader>
          <TableRow className="bg-active-overlay px-2 border-border-main">
            {headerData.map((item, index) => (<TableHead className="font-medium text-muted-foreground" key={index} >{item}</TableHead>))}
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
