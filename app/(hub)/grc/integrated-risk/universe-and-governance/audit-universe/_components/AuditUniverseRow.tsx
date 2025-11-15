import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { TableCell, TableRow } from "@/components/ui/table";
import { AlertTriangle, Calendar, CheckCircle2, Eye, MoreHorizontal, Pencil, Trash2 } from "lucide-react";
import type { AuditEntity } from "./types";
import { getCoverageStatusConfig, getRiskLevelStyles } from "./utils";

interface AuditUniverseRowProps {
  item: AuditEntity;
  index: number;
  onView?: (entity: AuditEntity) => void;
  onEdit?: (entity: AuditEntity) => void;
  onDelete?: (entity: AuditEntity) => void;
}

export function AuditUniverseRow({ item, index, onView, onEdit, onDelete }: AuditUniverseRowProps) {
  const coverageStatusConfig = getCoverageStatusConfig(item.coverageStatus);

  const getStatusIcon = () => {
    switch (coverageStatusConfig.icon) {
      case "AlertTriangle":
        return <AlertTriangle className="h-3 w-3" />;
      case "Calendar":
        return <Calendar className="h-3 w-3" />;
      case "CheckCircle2":
        return <CheckCircle2 className="h-3 w-3" />;
      default:
        return null;
    }
  };

  return (
    <TableRow key={`${item.id}-${index}`} className="hover:bg-active-overlay group border-b border-border-main">
      <TableCell className="font-medium">{item.entityId}</TableCell>
      <TableCell className="font-medium">{item.entity}</TableCell>
      <TableCell className="text-text-muted">{item.process}</TableCell>
      <TableCell className="text-text-muted">{item.businessUnit}</TableCell>
      <TableCell className="text-text-muted">{item.location}</TableCell>
      <TableCell>
        <div className="flex flex-wrap gap-1.5">
          {item.linkedRisks.map((risk, idx) => (
            <Badge
              key={idx}
              className="px-3 py-1 bg-[#07838F1A] text-[#055091] text-xs font-semibold rounded-md"
            >
              {risk}
            </Badge>
          ))}
        </div>
      </TableCell>
      <TableCell>
        <Badge
          className={`${getRiskLevelStyles(item.riskLevel)} rounded-full font-bold border-none`}
        >
          {item.riskLevel}
        </Badge>
      </TableCell>
      <TableCell className="px-6 py-4 text-sm text-gray-700 font-medium">{item.lastAudit}</TableCell>
      <TableCell className="px-6 py-4 text-sm text-gray-700 font-medium">{item.nextDue}</TableCell>
      <TableCell>
        <Badge
          className={`${coverageStatusConfig.className}`}
        >
          {getStatusIcon()}
          {coverageStatusConfig.text}
        </Badge>
      </TableCell>
      <TableCell>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 text-muted-foreground hover:text-foreground hover:bg-accent"
            >
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-40">
            <DropdownMenuItem
              className="cursor-pointer text-foreground hover:bg-accent focus:bg-accent"
              onClick={() => onView?.(item)}
            >
              <Eye className="h-4 w-4 mr-2" />
              <span>View Details</span>
            </DropdownMenuItem>
            <DropdownMenuItem
              className="cursor-pointer text-foreground hover:bg-accent focus:bg-accent"
              onClick={() => onEdit?.(item)}
            >
              <Pencil className="h-4 w-4 mr-2" />
              <span>Edit Entity</span>
            </DropdownMenuItem>
            <DropdownMenuItem
              className="cursor-pointer text-danger hover:bg-danger focus:bg-danger/10"
              onClick={() => onDelete?.(item)}
            >
              <Trash2 className="h-4 w-4 mr-2 text-danger" />
              <span>Delete</span>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </TableCell>
    </TableRow>
  );
}
