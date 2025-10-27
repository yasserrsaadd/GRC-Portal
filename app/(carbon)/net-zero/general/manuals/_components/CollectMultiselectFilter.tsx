"use client";

import { CiFilter } from "react-icons/ci";
import { CollectMultiselectFilterProps } from "@/lib/types/collect.types"; // Assuming path
import { cn } from "@/lib/utils"; // Assuming path

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export default function CollectMultiselectFilter({
  setValue,
  value,
  style,
}: CollectMultiselectFilterProps) {
  const filterOptions = ["Pending", "Accepted", "Rejected"];

  const handleValueSelect = (val: string) => {
    // Check if `value` is defined, default to empty array if not
    const current = value || [];
    
    setValue(
      current.includes(val)
        ? current.filter((v) => v !== val) // Remove item
        : [...current, val] // Add item
    );
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost" // Use "ghost" for a button that looks like text
          className={cn(
            // Base styles from your original component
            "font-semibold text-[#9C9C9C] w-full flex justify-center items-center cursor-pointer py-2 text-nowrap",
            // Dark mode styles from your original component
            "dark:bg-gray-900 dark:text-gray-300 dark:border dark:border-gray-700 rounded-md dark:hover:bg-gray-800 dark:hover:text-gray-200",
            style // Apply the user's custom style prop
          )}
        >
          <CiFilter className="mx-2 text-[#9E939A]" />
          Filter Status
        </Button>
      </DropdownMenuTrigger>

      <DropdownMenuContent
        className="dark:bg-gray-900 dark:text-gray-300 dark:border dark:border-gray-700"
        // This prevents the menu from closing every time a user clicks an item,
        // which is standard behavior for a multi-select filter.
        onCloseAutoFocus={(e) => e.preventDefault()}
      >
        {filterOptions.map((item) => (
          <DropdownMenuCheckboxItem
            key={item}
            checked={value?.includes(item)}
            onCheckedChange={() => handleValueSelect(item)}
            className="dark:focus:bg-gray-800 dark:data-[state=checked]:bg-gray-700"
          >
            {item}
          </DropdownMenuCheckboxItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}