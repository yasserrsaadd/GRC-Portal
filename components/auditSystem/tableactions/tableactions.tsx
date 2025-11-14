"use client";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { MoreHorizontalIcon } from "lucide-react";
import Link from "next/link";
import type React from "react";

interface TableActionsProps {
  actions: {
    label: string | React.ReactElement;
    onClick?: () => void;
    disabled?: boolean;
    link?: string;
    target?: string;
  }[];
  selectTitle?: string;
}


export default function TableActions({ actions = [] ,selectTitle}: TableActionsProps) {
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
              action.link ? (
                <DropdownMenuItem
                  className="hover:bg-selection-bg text-text-muted"
                  key={index}
                  asChild
                  disabled={action.disabled}
                >
                  <Link target={action.target || '_self'} href={action.link} tabIndex={-1} onClick={action.onClick ? (e) => { e.preventDefault(); handleAction(action.onClick!); } : undefined}>
                    {action.label}
                  </Link>
                </DropdownMenuItem>
              ) : (
                <DropdownMenuItem
                  className="hover:bg-selection-bg text-text-muted"
                  key={index}
                  onSelect={() => action.onClick && handleAction(action.onClick)}
                  disabled={action.disabled}
                >
                  {action.label}
                </DropdownMenuItem>
              )
            ))}
          </DropdownMenuGroup>
        </DropdownMenuContent>
      </DropdownMenu>
    </>
  );
}