import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Trash2 } from "lucide-react";
import { Holding } from "./types";

interface HoldingsTableProps {
  holdings: Holding[];
  onHoldingChange: (holdingIndex: number, field: keyof Holding, value: string) => void;
  onDeleteHolding: (holdingIndex: number) => void;
}

const HoldingsTable = ({
  holdings,
  onHoldingChange,
  onDeleteHolding,
}: HoldingsTableProps) => {
  return (
    <div className="flex flex-col gap-4">
      <h3 className="text-xl font-bold">Major Holdings (Optional)</h3>
      <div className="border border-border rounded-lg overflow-x-auto">
        <table className="w-full">
          <thead className="bg-bg-4 dark:bg-bg-4">
            <tr>
              <th className="px-4 py-2 text-left text-sm font-semibold border-b border-border">Company</th>
              <th className="px-4 py-2 text-left text-sm font-semibold border-b border-border">Ticker</th>
              <th className="px-4 py-2 text-left text-sm font-semibold border-b border-border">Value ($M)</th>
              <th className="px-4 py-2 text-left text-sm font-semibold border-b border-border">Emissions (tCO₂e)</th>
              <th className="px-4 py-2 text-left text-sm font-semibold border-b border-border">Data Source</th>
              <th className="px-4 py-2 text-left text-sm font-semibold border-b border-border">Actions</th>
            </tr>
          </thead>
          <tbody>
            {holdings.map((holding, holdingIndex) => (
              <tr key={holdingIndex} className="border-b border-border">
                <td className="px-4 py-2">
                  <Input
                    value={holding.company}
                    placeholder="Company name"
                    onChange={(e) =>
                      onHoldingChange(holdingIndex, "company", e.target.value)
                    }
                    className="border-border"
                  />
                </td>
                <td className="px-4 py-2">
                  <Input
                    value={holding.ticker}
                    placeholder="Ticker"
                    onChange={(e) =>
                      onHoldingChange(holdingIndex, "ticker", e.target.value)
                    }
                    className="border-border"
                  />
                </td>
                <td className="px-4 py-2">
                  <Input
                    value={holding.value}
                    placeholder="0"
                    onChange={(e) =>
                      onHoldingChange(holdingIndex, "value", e.target.value)
                    }
                    className="border-border"
                  />
                </td>
                <td className="px-4 py-2">
                  <Input
                    value={holding.emissions}
                    placeholder="0"
                    onChange={(e) =>
                      onHoldingChange(holdingIndex, "emissions", e.target.value)
                    }
                    className="border-border"
                  />
                </td>
                <td className="px-4 py-2">
                  <Select
                    value={holding.dataSource}
                    onValueChange={(value) =>
                      onHoldingChange(holdingIndex, "dataSource", value)
                    }
                  >
                    <SelectTrigger className="w-full border-border">
                      <SelectValue placeholder="Select source" />
                    </SelectTrigger>
                    <SelectContent className="bg-bg-2 border-border">
                      <SelectItem value="Reported">Reported</SelectItem>
                      <SelectItem value="Estimated">Estimated</SelectItem>
                    </SelectContent>
                  </Select>
                </td>
                <td className="px-4 py-2 text-center">
                  <Button
                    variant="ghost"
                    size="icon"
                    className="text-danger hover:text-danger-hover hover:bg-danger/10"
                    onClick={() => onDeleteHolding(holdingIndex)}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default HoldingsTable;