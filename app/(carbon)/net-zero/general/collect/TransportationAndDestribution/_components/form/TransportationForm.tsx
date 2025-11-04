"use client";

import Loading from "@/components/Loading";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useNetZeroStore } from "@/lib/stores/netZeroStore";
import { TdFormProps } from "@/lib/types/collect.types";
import { cn } from "@/lib/utils";
import { formatTextFunction } from "@/lib/utils/formatText";
import { formatDate } from "date-fns";
import { CalendarIcon } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";

import { methods, upStreamMethods } from "@/lib/constants/index";


const TransportationAndDistributionForm = ({
  TransportationOrDistribution,
  upStreamOrDownstream,
}: TdFormProps) => {
  const { t } = useTranslation();

  const [activeMethod, setActiveMethod] = useState("");
  const [selected, setSelected] = useState("actual");
  const [qtyInputs, setQtyInputs] = useState<{ qty_inputs?: any }>({});
  const [reportingYearValue, setReportingYearValue] = useState("");
  const [customFactorValues, setCustomFactorValues] = useState<any>({});
  const [formStateForEmissionValues, setFormStateForEmissionValues] = useState(
    {}
  );
  const [reportingYearList, setReportingYearList] = useState<string[]>([]);

  const {
    companyAssets,
    departments,
    itemSpecificities,
    tdDynamicFactors,
    tdEmissionSourceId,
    tdLoading,
    tdSubmitLoading,
    tdError,
    fetchCompanyAssets,
    fetchDepartments,
    fetchItemSpecificities,
    fetchTdEmissionSourceId,
    fetchTdDynamicFactors,
    submitTdFullForm,
    resetTdState,
  } = useNetZeroStore();

  const approachType = useMemo(() => {
    if (upStreamOrDownstream == "Downstream") {
      return TransportationOrDistribution === "Transportation"
        ? "downstream transportation"
        : "downstream distribution";
    }
    return TransportationOrDistribution === "Transportation"
      ? "upstream transportation"
      : "upstream distribution";
  }, [TransportationOrDistribution, upStreamOrDownstream]);

  useEffect(() => {
    fetchCompanyAssets();
    fetchDepartments();
    fetchItemSpecificities();
    fetchTdEmissionSourceId(
      activeMethod,
      TransportationOrDistribution,
      upStreamOrDownstream
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (activeMethod) {
      fetchTdEmissionSourceId(
        activeMethod,
        TransportationOrDistribution,
        upStreamOrDownstream
      );
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeMethod]);

  useEffect(() => {
    if (activeMethod) {
      fetchTdDynamicFactors(
        upStreamOrDownstream,
        approachType,
        activeMethod,
        formStateForEmissionValues
      );
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [formStateForEmissionValues, activeMethod]);

  useEffect(() => {
    setCustomFactorValues({});
    setFormStateForEmissionValues({});
    setReportingYearList([]);
    setReportingYearValue("");
    setSelected("actual");
    setQtyInputs({});
    resetTdState(); 
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [TransportationOrDistribution, activeMethod]);

  // 5. Update reporting year list when factors change
  useEffect(() => {
    if (tdDynamicFactors && typeof tdDynamicFactors === 'object' && 'emission_value_by_year' in tdDynamicFactors) {
      const emissionValueByYear = (tdDynamicFactors as any).emission_value_by_year;
      if (emissionValueByYear && typeof emissionValueByYear === 'object') {
        const yearMap = new Map();
        for (const emissionType in emissionValueByYear) {
          const entries = emissionValueByYear[emissionType];
          if (Array.isArray(entries)) {
            for (const entry of entries) {
              if (entry && typeof entry === 'object' && 'year' in entry) {
                if (!yearMap.has(entry.year)) yearMap.set(entry.year, true);
              }
            }
          }
        }
        const uniqueYears = Array.from(yearMap.keys()).map(String);
        uniqueYears.sort((a, b) => Number(a) - Number(b));
        setReportingYearList(uniqueYears);
      }
    }
  }, [tdDynamicFactors]);

  const handleQtyInputs = (value: string | number, key: string) => {
    setQtyInputs((prev) => ({
      ...prev,
      qty_inputs: {
        ...prev.qty_inputs,
        [key]: Number(value) || 0,
      },
    }));
  };

  const handleCustomFactorChange = (key: string, value: any) => {
    setCustomFactorValues((prev: any) => ({
      ...prev,
      [key]: value,
    }));
  };

  const handleDynamicFactorChange = (mainKey: string, key: string, value: any) => {
    setFormStateForEmissionValues((prev) => ({
      ...prev,
      [key]: value,
    }));
    setCustomFactorValues((prev: any) => ({
      ...prev,
      [mainKey]: {
        ...prev[mainKey],
        [key]: value,
      },
    }));
  };

  const handleSubmit = () => {
    const payload = {
      customFactorValues,
      qtyInputs,
      reportingYearValue,
      selected,
      dynamicFactors: tdDynamicFactors,
      emissionSourceId: tdEmissionSourceId,
    };
    submitTdFullForm(payload);
  };

  const methodList =
    TransportationOrDistribution === "Transportation" ? methods : upStreamMethods;
  const HIDDEN_ACTIVITY_KEYS = new Set(["category_type", "approach", "method"]);

  return (
    <>
      {/* Method Selection */}
      <div className="grid lg:grid-cols-3 gap-4 ">
        {methodList.map((method: any) => (
          <Button
            variant={"ghost"}  
            key={method.methodType}
            title={method.name}
            className={cn(
              "group relative text-secondary border-neutral-300 h-auto flex flex-col gap-2 text-left text-lg font-semibold py-4 px-6 transition-all rounded-lg border-2",
              activeMethod === method.methodType
                ? "bg-[var(--bg-brand-light)]"
                : "text-muted dark:text-[var(--text-primary)] hover:bg-gray-100 dark:hover:bg-gray-700"
            )}
            onClick={() => setActiveMethod(method.methodType)}
          >
            <div 
            className={cn("font-bold",
              activeMethod === method.methodType
              ? "text-primary": ""
            )}>{method.name}</div>
            <div className="text-sm text-wrap text-muted-foreground font-normal">
              {method.description}
            </div>
          </Button>
        ))}
      </div>

      {/* Error Display */}
      {tdError && (
        <div className="bg-destructive/10 text-destructive p-4 rounded-lg mt-4">
          <p className="font-semibold">{t("Error")}:</p>
          <p>{tdError}</p>
        </div>
      )}

      {/* Form Inputs */}
      <div className="bg-white dark:bg-[var(--bg-elevated)] border-2 p-4 rounded-xl mt-3 relative border-neutral-300">
        {tdLoading && (
          <div className="absolute inset-0 w-full h-full z-10 bg-background/80 flex justify-center items-center">
            <Loading />
          </div>
        )}

        {activeMethod !== "" && (
          <div className="grid lg:grid-cols-2 gap-4">
            {/* Asset Select */}
            <div className="space-y-2">
              <Label>{t("Select Assets")}</Label>
              <Select
                disabled={companyAssets.length === 0}
                value={customFactorValues?.companyAssetIds || ""}
                onValueChange={(value) =>
                  handleCustomFactorChange("companyAssetIds", value)
                }
              >
                <SelectTrigger>
                  <SelectValue placeholder={t("Enter Assets ...")} />
                </SelectTrigger>
                <SelectContent>
                  {companyAssets.map((option: any) => (
                    <SelectItem key={option.id} value={`${option.id}`}>
                      {option.assetName}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            
            {/* Department Select */}
            <div className="space-y-2">
              <Label>{t("Enter Project / Departement ...")}</Label>
              <Select
                disabled={departments.length === 0}
                value={customFactorValues?.projectIds || ""}
                onValueChange={(value) =>
                  handleCustomFactorChange("projectIds", value)
                }
              >
                <SelectTrigger>
                  <SelectValue
                    placeholder={t("Enter Project / Departement ...")}
                  />
                </SelectTrigger>
                <SelectContent>
                  {departments.map((option: any) => (
                    <SelectItem key={option.id} value={option.id.toString()}>
                      {option.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        )}

        {/* Dynamic Form Section */}
        {tdDynamicFactors != null &&
          activeMethod != "" &&
          customFactorValues?.projectIds != undefined &&
          customFactorValues?.companyAssetIds != undefined && (
            <>
              {/* Actual/Estimate Checkbox */}
              <div className="mt-5 mb-5 space-y-2">
                <Label>{t("Actual / Estimate data")}</Label>
                <div className="flex flex-row gap-5 cursor-pointer">
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="actual"
                      checked={selected === "actual"}
                      onCheckedChange={() => setSelected("actual")}
                    />
                    <Label htmlFor="actual" className="cursor-pointer">
                      {t("Actual")}
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="estimate"
                      checked={selected === "estimate"}
                      onCheckedChange={() => setSelected("estimate")}
                    />
                    <Label htmlFor="estimate" className="cursor-pointer">
                      {t("Estimate")}
                    </Label>
                  </div>
                </div>
              </div>

              {/* Specificity Selects */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 my-3">
                <div className="space-y-2">
                  <Label>{t("Source Physical")}</Label>
                  <Select
                    value={customFactorValues?.source_physical || ""}
                    onValueChange={(value) =>
                      handleCustomFactorChange("source_physical", value)
                    }
                  >
                    <SelectTrigger>
                      <SelectValue placeholder={t("Choose")} />
                    </SelectTrigger>
                    <SelectContent>
                      {itemSpecificities?.source_physical?.map((item: any) => (
                        <SelectItem key={item.source} value={item.source}>
                          {item.source}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>{t("Source Service")}</Label>
                  <Select
                    value={customFactorValues?.source_service || ""}
                    onValueChange={(value) =>
                      handleCustomFactorChange("source_service", value)
                    }
                  >
                    <SelectTrigger>
                      <SelectValue placeholder={t("Choose")} />
                    </SelectTrigger>
                    <SelectContent>
                      {itemSpecificities?.source_service?.map((item: any) => (
                        <SelectItem key={item.source} value={item.source}>
                          {item.source}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>{t("Location Specificity")}</Label>
                  <Select
                    value={customFactorValues?.location_specificity || ""}
                    onValueChange={(value) =>
                      handleCustomFactorChange("location_specificity", value)
                    }
                  >
                    <SelectTrigger>
                      <SelectValue placeholder={t("Choose")} />
                    </SelectTrigger>
                    <SelectContent>
                      {itemSpecificities?.location_specificity?.map((item: any) => (
                        <SelectItem key={item.location} value={item.location}>
                          {item.location}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
              
              {/* Date Pickers */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>{t("From")}</Label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        variant={"outline"}
                        className={cn(
                          "w-full justify-start text-left font-normal",
                          !customFactorValues.from_date &&
                            "text-muted-foreground"
                        )}
                      >
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {customFactorValues.from_date ? (
                          formatDate(customFactorValues.from_date, "PPP")
                        ) : (
                          <span>{t("Pick a date")}</span>
                        )}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0">
                      <Calendar
                        mode="single"
                        selected={customFactorValues.from_date}
                        onSelect={(date) =>
                          handleCustomFactorChange("from_date", date)
                        }
                        initialFocus
                      />
                    </PopoverContent>
                  </Popover>
                </div>
                <div className="space-y-2">
                  <Label>{t("To")}</Label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        variant={"outline"}
                        className={cn(
                          "w-full justify-start text-left font-normal",
                          !customFactorValues.toDate && "text-muted-foreground"
                        )}
                      >
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {customFactorValues.toDate ? (
                          formatDate(customFactorValues.toDate, "PPP")
                        ) : (
                          <span>{t("Pick a date")}</span>
                        )}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0">
                      <Calendar
                        mode="single"
                        selected={customFactorValues.toDate}
                        onSelect={(date) =>
                          handleCustomFactorChange("toDate", date)
                        }
                        initialFocus
                      />
                    </PopoverContent>
                  </Popover>
                </div>
              </div>
              
              {/* Dynamic Factor Selects */}
              {Object.entries(tdDynamicFactors)
                .filter(
                  ([key]) =>
                    ![
                      "additional_payload",
                      "qty_inputs",
                      "source",
                      "emission_value_by_year",
                    ].includes(key)
                )
                .map(([mainKey, subObject]: [string, any]) => (
                  <div
                    key={mainKey}
                    className="mt-4 border-b pb-4"
                  >
                    <>
                      <h3 className="font-bold text-primary">
                        {formatTextFunction(mainKey)}
                      </h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-2">
                        {Object.entries(subObject)
                          .filter(
                            ([key]) =>
                              mainKey !== "activity" ||
                              !HIDDEN_ACTIVITY_KEYS.has(key)
                          )
                          .map(([key, options]: [string, any]) => (
                            <div
                              key={`${mainKey}-${key}`}
                              className={cn(
                                "space-y-2",
                                options.length === 0 && "hidden"
                              )}
                            >
                              <Label>{formatTextFunction(key)}</Label>
                              <Select
                                value={(formStateForEmissionValues as Record<string, string>)[key] || ""}
                                onValueChange={(value) =>
                                  handleDynamicFactorChange(mainKey, key, value)
                                }
                              >
                                <SelectTrigger>
                                  <SelectValue
                                    placeholder={`${t(
                                      "Select"
                                    )} ${formatTextFunction(key)}`}
                                  />
                                </SelectTrigger>
                                <SelectContent>
                                  {Array.isArray(options) &&
                                    options.map((option) => (
                                      <SelectItem
                                        key={option}
                                        value={option}
                                      >
                                        {option}
                                      </SelectItem>
                                    ))}
                                </SelectContent>
                              </Select>
                            </div>
                          ))}
                      </div>
                    </>
                  </div>
                ))}

              {/* Reporting Year */}
              <div className="space-y-2 mt-4">
                <Label>{t("Reporting Year")}</Label>
                <Select
                  value={reportingYearValue || ""}
                  onValueChange={setReportingYearValue}
                  disabled={reportingYearList.length === 0}
                >
                  <SelectTrigger>
                    <SelectValue
                      placeholder={t("Select Reporting Year")}
                    />
                  </SelectTrigger>
                  <SelectContent>
                    {reportingYearList.map((year) => (
                      <SelectItem key={year} value={year}>
                        {year}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Quantity Inputs */}
              <h3 className="font-bold text-primary mt-4">
                {formatTextFunction("qty_inputs")}
              </h3>
              <div className="grid lg:grid-cols-3 gap-4 mt-2">
                {Array.isArray((tdDynamicFactors as any)?.qty_inputs) && ((tdDynamicFactors as any).qty_inputs as string[]).map((input: string, i: number) => (
                  <div key={`input-${i}`} className="space-y-2">
                    <Label>{formatTextFunction(input)}</Label>
                    <Input
                      type="number"
                      value={qtyInputs.qty_inputs?.[input] || ""}
                      onChange={(e) =>
                        handleQtyInputs(e.target.value, input)
                      }
                    />
                  </div>
                ))}
              </div>
            </>
          )}

        <Button
          disabled={tdLoading || activeMethod === "" || tdSubmitLoading}
          onClick={handleSubmit}
          className="my-4 w-full bg-primary hover:bg-[var(--accent-hover)] text-[var(--text-on-accent)] font-bold py-3 px-6 rounded-md text-md"
        >
          {tdSubmitLoading ? (
            <Loading />
          ) : null}
          {t("Calculate")}
        </Button>
      </div>
    </>
  );
};

export default TransportationAndDistributionForm;