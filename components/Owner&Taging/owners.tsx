"use client";

import { useEffect, useState } from "react";
import { Spinner } from "@/components/ui/spinner";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
} from "@/components/ui/command";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Check, ChevronsDown, ChevronsUpDown, X } from "lucide-react";
import { cn } from "@/lib/utils";
import Requests from "@/lib/api/index";

const OWNERS_STORAGE_KEY = "assignees";
const LAST_UPDATED_KEY = "assignees_last_updated";
const TWENTY_FOUR_HOURS_MS = 24 * 60 * 60 * 1000;

interface User {
  id: string | number;
  name: string;
}

interface OwnersProps {
  handleOwners: (selectedIds: (string | number)[]) => void;
  currentOwners?: string[];
}

const Owners: React.FC<OwnersProps> = ({ handleOwners, currentOwners = [] }) => {
  const [assignees, setAssignees] = useState<string[]>([]);
  const [assigneesArray, setAssigneesArray] = useState<User[]>([]);
  const [selectedValues, setSelectedValues] = useState<string[]>([]);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const lastUpdated = localStorage.getItem(LAST_UPDATED_KEY);
    const now = Date.now();

    if (lastUpdated && now - parseInt(lastUpdated, 10) > TWENTY_FOUR_HOURS_MS) {
      localStorage.removeItem(OWNERS_STORAGE_KEY);
      localStorage.removeItem(LAST_UPDATED_KEY);
    }
  }, []);

  const assigneesData = async () => {
    const storedAssignees = localStorage.getItem(OWNERS_STORAGE_KEY);

    if (storedAssignees) {
      try {
        const parsedAssignees: User[] = JSON.parse(storedAssignees);
        setAssigneesArray(parsedAssignees);
        const uniqueNames = [...new Set(parsedAssignees.map((item) => item.name))] as string[];
        setAssignees(uniqueNames);
      } catch (error) {
        console.error("Error parsing stored assignees:", error);
        fetchAssigneesFromApi();
      }
    } else {
      fetchAssigneesFromApi();
    }
  };

  const fetchAssigneesFromApi = async () => {
    try {
      const response = await Requests.Auth.getAllCompanyUsers();

      setAssigneesArray(response);
      localStorage.setItem(
        OWNERS_STORAGE_KEY,
        JSON.stringify(response)
      );
      localStorage.setItem(LAST_UPDATED_KEY, Date.now().toString());

      const uniqueNames = [
        ...new Set(response.map((item: User) => item.name)),
      ] as string[];
      setAssignees(uniqueNames);
    } catch (error) {
      console.error("Error fetching assignees:", error);
    }
  };

  useEffect(() => {
    assigneesData();
  }, []);

  useEffect(() => {
    if (assigneesArray.length > 0 && currentOwners.length > 0) {
      const defaultAssignees = currentOwners
        .map((name) => assigneesArray.find((item) => item?.name === name)?.name)
        .filter(Boolean) as string[];
      setSelectedValues(defaultAssignees);
    }
  }, [assigneesArray, currentOwners]);

  const handleSelect = (value: string) => {
    const newSelectedValues = selectedValues.includes(value)
      ? selectedValues.filter((item) => item !== value)
      : [...selectedValues, value];

    setSelectedValues(newSelectedValues);

    const selectedIds = newSelectedValues.map(
      (name) => assigneesArray.find((item) => item.name === name)!.id
    );
    handleOwners(selectedIds);
  };

  const handleRemove = (value: string) => {
    const newSelectedValues = selectedValues.filter((item) => item !== value);
    setSelectedValues(newSelectedValues);

    const selectedIds = newSelectedValues.map(
      (name) => assigneesArray.find((item) => item.name === name)!.id
    );
    handleOwners(selectedIds);
  };

  return (
    <>
      {assignees.length === 0 ? (
        <>
          <Spinner />
        </>
      ) : (
        <div className="w-full bg-bg-2">
          <Popover open={open} onOpenChange={setOpen}>
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                role="combobox"
                aria-expanded={open}
                className="w-full justify-between text-text-subtle font-en-body"
              >
                {selectedValues.length > 0
                  ? `${selectedValues.length} selected`
                  : "e.g. Alaa Mohamed"}
                <ChevronsDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-[470px] bg-transparent pointer-events-auto flex justify-end items-center p-0 border-0 shadow-none">
              <div className="bg-bg-2 rounded-xl p-2">
                <Command>
                  <CommandInput placeholder="Search assignees..." />
                  <CommandEmpty>No assignee found.</CommandEmpty>
                  <CommandGroup className="max-h-64 overflow-auto scroll-smooth" style={{ overscrollBehavior: "contain" }}>
                    {assignees.map((name) => (
                      <CommandItem
                        key={name}
                        value={name}
                        onSelect={() => handleSelect(name)}
                      >
                        <Check
                          className={cn(
                            "mr-2 h-4 w-4",
                            selectedValues.includes(name)
                              ? "opacity-100"
                              : "opacity-0"
                          )}
                        />
                        {name}
                      </CommandItem>
                    ))}
                  </CommandGroup>
                </Command>
              </div>
            </PopoverContent>
          </Popover>

          {selectedValues.length > 0 && (
            <div className="flex flex-wrap gap-2 mt-2">
              {selectedValues.map((value) => (
                <Badge key={value} variant="default">
                  {value}
                  <button
                    type="button"
                    onClick={() => handleRemove(value)}
                    className="ml-1 rounded-full outline-none ring-offset-background focus:ring-2 focus:ring-ring focus:ring-offset-2"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </Badge>
              ))}
            </div>
          )}
        </div>
      )}
    </>
  );
};

export default Owners;