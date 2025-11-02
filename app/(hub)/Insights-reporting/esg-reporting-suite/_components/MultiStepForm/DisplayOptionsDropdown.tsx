"use client";

import { IoSettingsOutline } from "react-icons/io5";
import { Checkbox } from "@/components/ui/checkbox";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

type VisibilityState = {
  details: boolean;
  evidence: boolean;
  framework: boolean;
  remarks: boolean;
  performance: boolean;
  qualityAssurance: boolean;
};

interface DisplayOptionsProps {
  visibility: VisibilityState;
  // eslint-disable-next-line no-unused-vars
  onVisibilityChange: (section: keyof VisibilityState) => void;
  className?: string;
  triggerClassName?: string;
}

export default function DisplayOptionsDropdown({
  visibility,
  onVisibilityChange,
  className,
  triggerClassName
}: DisplayOptionsProps) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        className={triggerClassName || "bg-[#07838F] hover:bg-[#07838fce] text-white px-2 py-2 rounded-md flex items-center gap-2"}
      >
        <IoSettingsOutline className="text-xl text-white" />
      </DropdownMenuTrigger>
      <DropdownMenuContent className={className}>
        <DropdownMenuLabel>Display Options</DropdownMenuLabel>
        <DropdownMenuItem
          className="flex items-center space-x-2 cursor-pointer"
          onSelect={(e) => e.preventDefault()}
        >
          <Checkbox
            checked={visibility.details}
            onCheckedChange={() => onVisibilityChange("details")}
            id="details"
          />
          <label htmlFor="details" className="cursor-pointer">Show details</label>
        </DropdownMenuItem>
        <DropdownMenuItem
          className="flex items-center space-x-2 cursor-pointer"
          onSelect={(e) => e.preventDefault()}
        >
          <Checkbox
            checked={visibility.framework}
            onCheckedChange={() => onVisibilityChange("framework")}
            id="framework"
          />
          <label htmlFor="framework" className="cursor-pointer">Show framework requirements</label>
        </DropdownMenuItem>
        <DropdownMenuItem
          className="flex items-center space-x-2 cursor-pointer"
          onSelect={(e) => e.preventDefault()}
        >
          <Checkbox
            checked={visibility.remarks}
            onCheckedChange={() => onVisibilityChange("remarks")}
            id="remarks"
          />
          <label htmlFor="remarks" className="cursor-pointer">Show remarks</label>
        </DropdownMenuItem>
        <DropdownMenuItem
          className="flex items-center space-x-2 cursor-pointer"
          onSelect={(e) => e.preventDefault()}
        >
          <Checkbox
            checked={visibility.evidence}
            onCheckedChange={() => onVisibilityChange("evidence")}
            id="evidence"
          />
          <label htmlFor="evidence" className="cursor-pointer">Show evidence</label>
        </DropdownMenuItem>
        <DropdownMenuItem
          className="flex items-center space-x-2 cursor-pointer"
          onSelect={(e) => e.preventDefault()}
        >
          <Checkbox
            checked={visibility.performance}
            onCheckedChange={() => onVisibilityChange("performance")}
            id="performance"
          />
          <label htmlFor="performance" className="cursor-pointer">Show performance</label>
        </DropdownMenuItem>
        <DropdownMenuItem
          className="flex items-center space-x-2 cursor-pointer"
          onSelect={(e) => e.preventDefault()}
        >
          <Checkbox
            checked={visibility.qualityAssurance}
            onCheckedChange={() => onVisibilityChange("qualityAssurance")}
            id="quality"
          />
          <label htmlFor="quality" className="cursor-pointer">Show quality assurance</label>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}