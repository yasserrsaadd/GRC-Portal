import { useState } from "react";
import { Button, Input } from "@/components/common";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

// ========================= Helpers & Tests =========================
export type Scenario = {
  name: string;
  ftes: number;
  workdays: number;
  hoursPerDay: number;
  nonAudit: number; // %
  training: number; // %
  admin: number; // %
};

export function computeAvailableHours(
  ftes: number,
  workdays: number,
  hoursPerDay: number,
  nonAudit: number,
  training: number,
  admin: number
) {
  const reduction = (nonAudit + training + admin) / 100;
  const raw = ftes * workdays * hoursPerDay * (1 - reduction);
  const safe = Number.isFinite(raw) ? raw : 0;
  return Math.max(0, Math.round(safe));
}

// ========================= ViewScenarios Modal =========================
export default function ViewScenarios({ plannedHours = 0, initialScenarios }: { plannedHours?: number; initialScenarios?: Scenario[] }) {
  const [scenarios, setScenarios] = useState<Scenario[]>(
    initialScenarios || [
      { name: "Baseline", ftes: 6, workdays: 210, hoursPerDay: 7.5, nonAudit: 20, training: 5, admin: 5 },
      { name: "Optimistic", ftes: 7, workdays: 215, hoursPerDay: 7.5, nonAudit: 15, training: 5, admin: 5 },
      { name: "Constrained", ftes: 5, workdays: 200, hoursPerDay: 7, nonAudit: 25, training: 5, admin: 10 },
    ]
  );

  const handleChange = (rowIdx: number, field: keyof Scenario, value: string) => {
    setScenarios((prev) =>
      prev.map((s, i) => (i === rowIdx ? { ...s, [field]: field === "name" ? value : Number(value) } : s))
    );
  };

  const addScenario = () => {
    const { name, ...base } = scenarios[0] || { ftes: 6, workdays: 210, hoursPerDay: 7.5, nonAudit: 20, training: 5, admin: 5 };
    setScenarios((prev) => [...prev, { name: "Custom", ...base }]);
  };

  const resetDefaults = () => {
    setScenarios([
      { name: "Baseline", ftes: 6, workdays: 210, hoursPerDay: 7.5, nonAudit: 20, training: 5, admin: 5 },
      { name: "Optimistic", ftes: 7, workdays: 215, hoursPerDay: 7.5, nonAudit: 15, training: 5, admin: 5 },
      { name: "Constrained", ftes: 5, workdays: 200, hoursPerDay: 7, nonAudit: 25, training: 5, admin: 10 },
    ]);
  };


  return (
    <>
      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Scenario</TableHead>
              <TableHead>FTEs</TableHead>
              <TableHead>Workdays</TableHead>
              <TableHead>Hours/Day</TableHead>
              <TableHead>Non‑Audit %</TableHead>
              <TableHead>Training %</TableHead>
              <TableHead>Admin %</TableHead>
              <TableHead className="whitespace-nowrap">
                <div className="flex items-center gap-1">
                  Available Hours
                </div>
              </TableHead>
              <TableHead className="whitespace-nowrap">
                <div className="flex items-center gap-1">
                  Utilisation
                </div>
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {scenarios.map((s, i) => {
              const available = computeAvailableHours(
                s.ftes,
                s.workdays,
                s.hoursPerDay,
                s.nonAudit,
                s.training,
                s.admin
              );
              const util = available > 0 ? (plannedHours / available) * 100 : 0;
              const utilColor = util >= 95 ? "text-rose-600" : util < 80 ? "text-amber-600" : "text-green-600";
              return (
                <TableRow key={i}>
                  <TableCell className="min-w-[140px]">
                    <Input value={s.name} onChange={(e) => handleChange(i, "name", e.target.value)} />
                  </TableCell>
                  <TableCell className="min-w-[110px]">
                    <Input type="number" value={s.ftes} onChange={(e) => handleChange(i, "ftes", e.target.value)} />
                  </TableCell>
                  <TableCell className="min-w-[120px]">
                    <Input type="number" value={s.workdays} onChange={(e) => handleChange(i, "workdays", e.target.value)} />
                  </TableCell>
                  <TableCell className="min-w-[120px]">
                    <Input
                      type="number"
                      step={0.5}
                      value={s.hoursPerDay}
                      onChange={(e) => handleChange(i, "hoursPerDay", e.target.value)}
                    />
                  </TableCell>
                  <TableCell className="min-w-[120px]">
                    <Input type="number" value={s.nonAudit} onChange={(e) => handleChange(i, "nonAudit", e.target.value)} />
                  </TableCell>
                  <TableCell className="min-w-[120px]">
                    <Input type="number" value={s.training} onChange={(e) => handleChange(i, "training", e.target.value)} />
                  </TableCell>
                  <TableCell className="min-w-[120px]">
                    <Input type="number" value={s.admin} onChange={(e) => handleChange(i, "admin", e.target.value)} />
                  </TableCell>
                  <TableCell className="font-medium">{available}</TableCell>
                  <TableCell className={`font-medium ${utilColor}`}>{util.toFixed(1)}%</TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </div>
      <div className="flex justify-end gap-2">
        <Button className="bg-primary" onClick={addScenario}>
          Add Scenario
        </Button>
        <Button className="bg-warning" onClick={resetDefaults}>
          Reset
        </Button>
      </div>
    </>
  );
}
