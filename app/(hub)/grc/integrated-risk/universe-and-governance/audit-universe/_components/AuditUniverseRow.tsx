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
import { AuditEntity } from "./types";
import { getCoverageStatusConfig, getRiskLevelStyles } from "./utils";

interface AuditUniverseRowProps {
  item: AuditEntity;
  index: number;
}

export function AuditUniverseRow({ item, index }: AuditUniverseRowProps) {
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
    <TableRow key={`${item.id}-${index}`} className="hover:bg-gray-50 dark:hover:bg-[#55545479]">
      <TableCell className="font-medium text-gray-900 dark:text-gray-100">{item.id}</TableCell>
      <TableCell className="font-medium text-gray-900 dark:text-gray-100">{item.entity}</TableCell>
      <TableCell className="text-gray-600 dark:text-gray-400">{item.process}</TableCell>
      <TableCell className="text-gray-600 dark:text-gray-400">{item.businessUnit}</TableCell>
      <TableCell className="text-gray-600 dark:text-gray-400">{item.location}</TableCell>
      <TableCell>
        <div className="flex flex-wrap gap-1.5">
          {item.linkedRisks.map((risk, idx) => (
            <Badge
              key={idx}
              className="px-3 py-1 bg-gradient-to-r from-blue-100 to-cyan-100 text-blue-800 text-xs font-semibold rounded-full border border-blue-200"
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
              className="h-8 w-8 text-gray-600 dark:text-gray-400 hover:text-gray-700 hover:bg-gray-100"
            >
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-25 bg-white dark:bg-[#3d3d3d]">
            <DropdownMenuItem className="cursor-pointer hover:bg-gray-100">
              <Eye className="h-4 w-4 mr-2 text-gray-500" />
              <span>View</span>
            </DropdownMenuItem>
            <DropdownMenuItem className="cursor-pointer hover:bg-gray-100">
              <Pencil className="h-4 w-4 mr-2 text-gray-500" />
              <span>Edit</span>
            </DropdownMenuItem>
            <DropdownMenuItem className="cursor-pointer hover:bg-gray-100 text-red-600">
              <Trash2 className="h-4 w-4 mr-2" />
              <span>Delete</span>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </TableCell>
    </TableRow>
  );
}
