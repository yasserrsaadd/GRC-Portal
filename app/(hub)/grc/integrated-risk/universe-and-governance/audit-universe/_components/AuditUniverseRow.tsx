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

interface ConfigField {
  id: string;
  name: string;
  enabled: boolean;
}

interface AuditUniverseRowProps {
  item: AuditEntity;
  index: number;
  configFields: ConfigField[];
  onView?: (entity: AuditEntity) => void;
  onEdit?: (entity: AuditEntity) => void;
  onDelete?: (entity: AuditEntity) => void;
}

export function AuditUniverseRow({ item, index, configFields, onView, onEdit, onDelete }: AuditUniverseRowProps) {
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

      {/* Dynamic config fields */}
      {configFields.map(field => (
        <TableCell key={field.id} className="text-text-muted">
          {item.configuredFields?.[field.name] || '-'}
        </TableCell>
      ))}

      <TableCell>
        <div className="flex flex-wrap gap-1.5">
          {item.linkedRisks.map((risk, idx) => (
            <Badge
              key={idx}
              className="px-3 py-1 bg-accent text-info-active text-xs font-semibold rounded-md"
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
      <TableCell className="px-6 py-4 text-sm text-muted font-medium">{item.lastAudit}</TableCell>
      <TableCell className="px-6 py-4 text-sm text-muted font-medium">{item.nextDue}</TableCell>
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
