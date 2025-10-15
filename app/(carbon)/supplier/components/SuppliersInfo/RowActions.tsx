"use client";

import { Button } from "@/components/ui/button";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { FiEdit2, FiExternalLink, FiEye, FiMail, FiTrash2 } from "react-icons/fi";
import { Supplier } from "./types";

export default function RowActions({ supplier }: { supplier: Supplier }) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="sm" className="gap-2 px-2">
          Actions
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-44">
        <DropdownMenuLabel>{supplier.name}</DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem className="gap-2"><FiEye /> View</DropdownMenuItem>
        <DropdownMenuItem className="gap-2"><FiEdit2 /> Edit</DropdownMenuItem>
        <DropdownMenuItem className="gap-2"><FiMail /> Send email</DropdownMenuItem>
        <DropdownMenuItem className="gap-2"><FiExternalLink /> Copy link</DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem className="gap-2 text-red-600 focus:text-red-600">
          <FiTrash2 /> Delete
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
