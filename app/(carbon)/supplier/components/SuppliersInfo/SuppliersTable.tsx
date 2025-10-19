// SuppliersTable.tsx
"use client";

import { Checkbox } from "@/components/ui/checkbox";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { useAlertActions } from "@/context/alert-context";
import axios from "axios";
import Cookies from "js-cookie";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { normalizeSuppliers } from "../../lib/normalize";
import { useSupplierEvents } from "../../lib/supplier-events";
import type { ApiSupplier, ApiSuppliersResponse, Status, Supplier } from "../../lib/types";
import Row from "./Row";
import Toolbar from "./Toolbar";


const SAMPLE: Supplier[] = [
  { id: "1", name: "HADY", contact: "hady215@gmail.com", region: "Aruba", sector: "cars", status: "Received", emissions: 1250 },
  { id: "2", name: "User", contact: "user@gmail.com", region: "Aruba", sector: "cars", status: "Sent", emissions: 890 },
  { id: "3", name: "Test", contact: "test@gmail.com", region: "Aruba", sector: "test", status: "Ready", emissions: 4200 },
  { id: "4", name: "User", contact: "test@gmail.com", region: "Aruba", sector: "cars", status: "Sent", emissions: 1850 },
];

export default function SuppliersTable({
  data = SAMPLE,
  endpoint = "https://apigetaway-staging.sustaingrc.com/carbon-system/suppliers/",
}: {
  data?: Supplier[];
  endpoint?: string;
}) {
  const [rows, setRows] = useState<readonly Supplier[]>(data);
  const [query, setQuery] = useState("");
  const [region, setRegion] = useState<string>("all");
  const [sector, setSector] = useState<string>("all");
  const [status, setStatus] = useState<"all" | Status>("all");
  const [selected, setSelected] = useState<Set<string>>(new Set());

  const [loading, setLoading] = useState<boolean>(true);
  const [err, setErr] = useState<string | null>(null);

  const { addAlert } = useAlertActions();


  const version = useSupplierEvents((s) => s.version);

  const rowsRef = useRef(rows);
  useEffect(() => {
    rowsRef.current = rows;
  }, [rows]);

  useEffect(() => {
    const controller = new AbortController();
    let isActive = true;

    (async () => {
      try {
        setLoading(true);
        setErr(null);

        const token = Cookies.get("accessToken");

        const res = await axios.get<ApiSuppliersResponse>(endpoint, {
          signal: controller.signal,
          headers: {
            Accept: "application/json",
            "Content-Type": "application/json",
            ...(token ? { Authorization: `Bearer ${token}` } : {}),
          },
        });

        const apiRows = (res.data?.data?.suppliers ?? []) as readonly ApiSupplier[];
        const normalized = normalizeSuppliers(apiRows);

        if (!isActive) return;

        const prev = rowsRef.current;
        const same =
          prev.length === normalized.length &&
          prev.every((p, i) =>
            p.id === normalized[i].id &&
            p.name === normalized[i].name &&
            p.contact === normalized[i].contact &&
            p.region === normalized[i].region &&
            p.sector === normalized[i].sector &&
            p.status === normalized[i].status &&
            p.emissions === normalized[i].emissions
          );

        if (!same) setRows(normalized);

        addAlert({
          type: "success",
          title: "Suppliers loaded",
          description: `Fetched ${normalized.length} suppliers successfully.`,
          duration: 2500,
        });
      } catch (e: any) {
        if (e?.code === "ERR_CANCELED" || e?.name === "CanceledError") return;

        setErr(e?.message || "Failed to fetch suppliers");
        addAlert({
          type: "error",
          title: "Fetch failed",
          description: e?.response?.data?.message || e?.message || "Unknown error",
          duration: 4000,
        });
      } finally {
        if (isActive) setLoading(false);
      }
    })();

    return () => {
      isActive = false;
      controller.abort();
    };
  }, [endpoint, addAlert, version]);

  const regions = useMemo(() => Array.from(new Set(rows.map((d) => d.region))), [rows]);
  const sectors = useMemo(() => Array.from(new Set(rows.map((d) => d.sector))), [rows]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return rows.filter((row) => {
      const matchQ = !q || row.name.toLowerCase().includes(q) || row.contact.toLowerCase().includes(q);
      const matchRegion = region === "all" || row.region === region;
      const matchSector = sector === "all" || row.sector === sector;
      const matchStatus = status === "all" || row.status === status;
      return matchQ && matchRegion && matchSector && matchStatus;
    });
  }, [rows, query, region, sector, status]);

  const allChecked = filtered.length > 0 && filtered.every((r) => selected.has(r.id)) && selected.size > 0;
  const someChecked = selected.size > 0 && filtered.some((r) => selected.has(r.id)) && !allChecked;

  const toggleAll = useCallback(
    (checked: boolean | "indeterminate") => {
      if (checked) setSelected(new Set(filtered.map((r) => r.id)));
      else {
        setSelected((prev) => {
          const next = new Set(prev);
          filtered.forEach((r) => next.delete(r.id));
          return next;
        });
      }
    },
    [filtered]
  );

  const toggleOne = useCallback((id: string, checked: boolean) => {
    setSelected((prev) => {
      const next = new Set(prev);
      if (checked) next.add(id);
      else next.delete(id);
      return next;
    });
  }, []);

  return (
    <div className="rounded-xl border bg-primary/10 p-3 shadow-sm sm:p-4">
      <Toolbar
        query={query} setQuery={setQuery}
        region={region} setRegion={setRegion} regions={regions}
        sector={sector} setSector={setSector} sectors={sectors}
        status={status} setStatus={setStatus}
        onReset={() => { setQuery(""); setRegion("all"); setSector("all"); setStatus("all"); }}
      />

      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow className="hover:bg-transparent">
              <TableHead className="w-10">
                <Checkbox
                  checked={allChecked ? true : someChecked ? "indeterminate" : false}
                  onCheckedChange={toggleAll}
                  aria-label="Select all"
                />
              </TableHead>
              <TableHead className="min-w-[160px]">Name</TableHead>
              <TableHead>Contact</TableHead>
              <TableHead>Region</TableHead>
              <TableHead>Sector</TableHead>
              <TableHead className="min-w-[140px]">Status</TableHead>
              <TableHead className="text-right">Emissions</TableHead>
              <TableHead className="w-[120px] text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {loading &&
              Array.from({ length: 4 }).map((_, i) => (
                <TableRow key={`skeleton-${i}`}>
                  <TableCell className="py-5 text-zinc-400" colSpan={8}>
                    Loading…
                  </TableCell>
                </TableRow>
              ))}

            {!loading &&
              filtered.map((row) => (
                <Row
                  key={row.id}
                  row={row}
                  checked={selected.has(row.id)}
                  onToggle={(c) => toggleOne(row.id, Boolean(c))}
                />
              ))}

            {!loading && filtered.length === 0 && (
              <TableRow>
                <TableCell colSpan={8} className="py-10 text-center text-sm">
                  {err ? "Failed to load data. Showing fallback." : "No suppliers match your filters."}
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
