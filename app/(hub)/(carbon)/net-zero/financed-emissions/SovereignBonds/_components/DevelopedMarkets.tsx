"use client";

import { Button } from "@/components/ui/button";
import CountryCard from "./CountryCard";

interface Country {
  code: string;
  name: string;
  flag: string;
  emissions_latest: number;
  total_debt: number;
  gdp_intensity: number;
}

interface Group {
  id: number;
  country_code: string;
  holdings_value: string | number;
  avg_maturity: string | number;
}

interface DevelopedMarketsProps {
  countries: Country[];
  groups: Group[];
  setGroups: React.Dispatch<React.SetStateAction<Group[]>>;
}

const DevelopedMarkets: React.FC<DevelopedMarketsProps> = ({
  countries,
  groups,
  setGroups,
}) => {
  const addGroup = () => {
    const newId = Math.max(...(groups || []).map((g) => g.id), 0) + 1;
    const newGroup: Group = {
      id: newId,
      country_code: "",
      holdings_value: "",
      avg_maturity: "",
    };
    setGroups([...(groups || []), newGroup]);
  };

  const removeGroup = (id: number) => {
    setGroups((groups || []).filter((group) => group.id !== id));
  };

  const handleInputChange = (id: string | number, field: string, value: string) => {
    const gid = typeof id === "string" ? parseInt(id, 10) || 0 : id;
    setGroups(
      (groups || []).map((group) =>
        group.id === gid ? { ...group, [field]: value } : group
      )
    );
  };

  return (
    <div className="bg-background p-6 rounded-lg border border-border-muted">
      <h2 className="text-2xl font-bold mb-4">
        Developed Markets
      </h2>
      <div className="border border-border-muted rounded-xl p-4">
        <div className="mb-6">
          <div className="flex items-center gap-4 mb-4">
            <h3 className="text-lg font-semibold">
              G7 Countries
            </h3>
            <p className="text-sm">
              Typically lower emission intensity per GDP
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {(groups || []).length > 0 ? (
              (groups || []).map((group) => (
                <CountryCard
                  key={group.id}
                  group={group}
                  countries={countries}
                  onRemove={() => removeGroup(group.id)}
                  onChange={handleInputChange}
                />
              ))
            ) : (
              <p className="text-text">
                No countries added. Add a country to start.
              </p>
            )}
          </div>
          <Button
            onClick={addGroup}
            variant="outline"
            className="mt-4 bg-primary/10 hover:bg-primary/20 border-primary text-primary"
          >
            + Add Developed Market
          </Button>
        </div>
      </div>
    </div>
  );
};

export default DevelopedMarkets;