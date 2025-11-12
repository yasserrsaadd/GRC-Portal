"use client";

import { Spinner } from "@/components/ui/spinner";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ScopesProps } from "@/lib/types/measure.types";
import { formatNumber } from "@/lib/utils/formatNumber";
import { useTranslation } from "react-i18next";
import DynamicForScopeData from "./DynamicForScopeData";


export default function Scopes({
  ScopesData,
  loading,
  target,
  totalEmissionsValue,
}: ScopesProps) {
  const { t } = useTranslation();

  const defaultScope = (ScopesData && ScopesData.length > 0 && ScopesData[0].scope) || "Scope 1";

  return (
    <>
      {loading ? (
        <Spinner />
      ) : (
        <div>
          <div className="flex justify-between items-center">
            <h1 className="font-medium text-3xl font-inter">Scopes</h1>
            <p className="p-2 bg-white rounded-lg font-medium text-base dark:bg-[var(--bg-elevated)] dark:text-[var(--text-primary)]">
              Total Emission:{" "}
              <span className="text-primary font-bold">
                {formatNumber(totalEmissionsValue)}
              </span>
              <small>(T CO₂e)</small>
            </p>
          </div>

          <div className="py-3">
            <Tabs defaultValue={target || defaultScope} className="w-full">
              <TabsList className="static grid w-full grid-cols-3 justify-around gap-3 mb-3 overflow-hidden rounded-md shadow-md bg-white h-auto p-0">
                {Array.isArray(ScopesData) && ScopesData.map((scopeObj) => (
                  <TabsTrigger
                    key={scopeObj.scope}
                    value={scopeObj.scope}
                    className={
                      "font-bold bg-white flex items-center justify-center border-0 text-base rounded-none shadow-none text-muted-foreground data-[state=active]:text-primary data-[state=active]:border-b-2 data-[state=active]:border-primary data-[state=active]:bg-white dark:data-[state=active]:bg-[var(--bg-inset)]"
                    }
                  >
                    <div className="flex items-center justify-center gap-2">

                      <p className=""></p>
                      {t(scopeObj.scope)}
                    </div>
                  </TabsTrigger>
                ))}
              </TabsList>

              {loading ? (
                <Spinner />
              ) : (
                Array.isArray(ScopesData) && ScopesData.map((scopeObj) => (
                  <TabsContent key={scopeObj.scope} value={scopeObj.scope}>
                    <DynamicForScopeData
                      data={scopeObj.emission_sources}
                      totalEmissionsValue={totalEmissionsValue}
                    />
                  </TabsContent>
                ))
              )}
            </Tabs>
          </div>
        </div>
      )}
    </>
  );
}