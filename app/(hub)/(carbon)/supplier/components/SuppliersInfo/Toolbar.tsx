"use client";
import type React from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent, SelectItem,
  SelectTrigger, SelectValue,
} from "@/components/ui/select";
import type { Status } from "../../lib/types";

type Props = {
  query: string;
  setQuery: React.Dispatch<React.SetStateAction<string>>;

  region: string;
  setRegion: React.Dispatch<React.SetStateAction<string>>;
  regions: string[];

  sector: string;
  setSector: React.Dispatch<React.SetStateAction<string>>;
  sectors: string[];

  status: "all" | Status;
  setStatus: React.Dispatch<React.SetStateAction<"all" | Status>>;

  onReset: () => void;
};


export default function Toolbar({
  query, setQuery,
  region, setRegion, regions,
  sector, setSector, sectors,
  status, setStatus,
  onReset,
}: Props) {
  return (
    <div className="mb-3 flex flex-col gap-3 sm:mb-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="relative w-full sm:w-80">
        <Input
          placeholder="Search suppliers..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="pl-3"
        />
      </div>

      <div className="flex flex-wrap items-center gap-2 sm:gap-3">
        <Select value={region} onValueChange={setRegion}>
          <SelectTrigger className="w-[140px]">
            <SelectValue placeholder="Region" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All regions</SelectItem>
            {regions.map((r) => (
              <SelectItem key={r} value={r}>{r}</SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select value={sector} onValueChange={setSector}>
          <SelectTrigger className="w-[140px]">
            <SelectValue placeholder="Sector" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All sectors</SelectItem>
            {sectors.map((s) => (
              <SelectItem key={s} value={s}>{s}</SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select value={status} onValueChange={(v) => setStatus(v as any)}>
          <SelectTrigger className="w-[140px]">
            <SelectValue placeholder="Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All status</SelectItem>
            <SelectItem value="Pending">Pending</SelectItem>
            <SelectItem value="Received">Received</SelectItem>
            <SelectItem value="Sent">Sent</SelectItem>
            <SelectItem value="Ready">Ready</SelectItem>
          </SelectContent>
        </Select>

        <Button variant="outline" className="ml-auto" onClick={onReset}>
          Reset
        </Button>
      </div>
    </div>
  );
}
