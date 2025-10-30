"use client";

import { MoreHorizontalIcon } from "lucide-react";
import type React from "react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export default function TableActions({ actions = [] ,selectTitle}: { 
  actions: { label: string | React.ReactElement; onClick?: () => void; disabled?: boolean }[] ,
  selectTitle?: string
}) {
  const handleAction = (onClick: () => void) => {
    onClick();
  };

  return (
    <>
      <DropdownMenu modal={false}>
        <DropdownMenuTrigger asChild className="bg-bg-light">
          <Button variant="outline" aria-label="Open menu" size="icon-sm">
            <MoreHorizontalIcon />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent className="w-fit bg-bg-light" align="end">
          {
            selectTitle &&
            <DropdownMenuLabel>{selectTitle || 'Actions'}</DropdownMenuLabel>
          }
          <DropdownMenuGroup>
            {actions.map((action, index) => (
              <DropdownMenuItem
              className="hover:bg-selection-bg text-text-muted"
                key={index}
                onSelect={() => action.onClick && handleAction(action.onClick)}
                disabled={action.disabled}
              >
                {action.label}
              </DropdownMenuItem>
            ))}
          </DropdownMenuGroup>
        </DropdownMenuContent>
      </DropdownMenu>
    </>
  );
}