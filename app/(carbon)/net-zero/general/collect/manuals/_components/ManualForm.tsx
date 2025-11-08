"use client";

import { useNetZeroStore } from "@/lib/stores/netZeroStore";
import type {
  ManualFormProps,
  ManualFormValues,
} from "@/lib/types/collect.types";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import * as z from "zod";

import { DatePicker } from "@/components/date-picker";
import dayjs from "dayjs";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { FaRegCircleCheck } from "react-icons/fa6";
import { IoIosCheckmarkCircle } from "react-icons/io";
import { MdOutlineUploadFile } from "react-icons/md";
import ManualInputPopUp from "./ManualInputPopUp";

import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Spinner } from "@/components/ui/spinner";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";

const formSchema = z.object({
  fromDate: z.string().min(1, "Start Date is required"),
  toDate: z.string().min(1, "End Date is required"),
  departmentProject: z.string().min(1, "Department/Project is required"),
  assetsType: z.string().min(1, "Assets Type is required"),
  assets: z.string().min(1, "Assets is required"),
  activity: z.string().min(1, "Activity is required"),
  eFactors: z.string(), 
  uom: z.string(), 
  quantity: z.any(), 
  reportingYear: z.string().min(1, "Reporting Years required"),
  source_physical: z.string().min(1, "Source Physical required"),
  source_service: z.string().min(1, "Source Service required"),
  location_specificity: z.string().min(1, "Location Specificity required"),
  file: z.any().refine(val => val && (val.length > 0 || (val instanceof FileList && val.length > 0)), "Evidence file is required"),
  actual_data: z.string().min(1, "Please select Actual or Estimate"),
  additionalPayload: z.record(z.any()).optional().nullable(),
});

type FormValues = z.infer<typeof formSchema>;

export default function ManualForm({
  AssetsError,
  loading,
  getTableData,
  allItemSpecificities,
}: ManualFormProps) {
  // Use Zustand store
  const {
    submitManualForm,
    isSubmittingForm,
    companyAssets,
    departments,
    emissionSourceData,
    fetchCompanyAssets,
    fetchDepartments,
    fetchEmissionSourceData,
    isLoadingAssets,
    isLoadingSpecificities,
  } = useNetZeroStore();
  const [uploadValue, setUploadValue] = useState<FileList | null>(null);

  const [submitLoading, setSubmitLoading] = useState<boolean>(false);

  const [selectedActivity, setSelectedActivity] = useState<
    Record<string, string> | "No Options" | null
  >(null);
  const [selectedEFactors, setSelectedEFactors] = useState<
    Record<string, string> | "No Options" | null
  >(null);
  const [selectedUom, setSelectedUom] = useState<
    Record<string, string> | "No Options" | null
  >(null);

  const [additionalPayload, setAdditionalPayload] = useState<
    Record<string, any>
  >({});
  const [additionalPayloadData, setAdditionalPayloadData] = useState<
    Record<string, any> | null
  >({});
  const [inputValues, setInputValues] = useState<
    Record<string, Record<string, any>>
  >({});

  const [Quantity, SetQuantity] = useState<Record<string, any> | null>(null);
  const [startDateValue, setStartDateValue] = useState<Date | undefined>(undefined);
  const [endDateValue, setEndDateValue] = useState<Date | undefined>(undefined);
  const [selected, setSelected] = useState<"actual" | "estimate" | "">("");

  const [departmentProjects, setDepartmentProjects] = useState<
    { value: string; label: string }[]
  >([]);
  const [departmentProjectsData, setDepartmentProjectsData] = useState<any[]>(
    []
  );
  const [selectedDepartmentProject, setSelectedDepartmentProject] = useState<
    string | undefined
  >("");
  const [loadingDepartments, setLoadingDepartments] = useState<boolean>(false);

  const [CompanyAssetAll, setCompanyAssetAll] = useState<any[]>([]);
  const [companyAssetDrop, setCompanyAssetDrop] = useState<string[]>([]);
  const [companyAssetSelected, setCompanyAssetSelected] = useState<
    string | null
  >(null);
  const [companyAssetsLoad, setCompanyAssetsLoad] = useState<boolean>(false);

  const [emissionsAll, setEmissionsAll] = useState<any[]>([]);
  const [emissions, setEmissions] = useState<string[]>([]);
  const [selectedEmissions, setSelectedEmissions] = useState<string>("");
  const [dataByActivity, setDataByActivity] = useState<any[]>([]);
  const [dataEFactorByActivity, setDataEFactorByActivity] = useState<string[]>(
    []
  );
  const [dataUOMByActivity, setDataUOMByActivity] = useState<string[]>([]);
  const [dataByEmissions, setDataByEmissions] = useState<any[]>([]);
  const [dataActivityByEmissions, setDataActivityByEmissions] = useState<
    string[]
  >([]);
  const [CustomFactors, setCustomFactors] = useState<any[]>([]);
  const [associatedFactors, setAssociatedFactors] = useState<any[]>([]);

  const [isPayloadModalOpen, setIsPayloadModalOpen] = useState(false);
  const [isQuantityModalOpen, setIsQuantityModalOpen] = useState(false);

  const getAssetsData = () => {
    return companyAssets;
  };

  const processDepartmentProjects = () => {
    setLoadingDepartments(true);
    try {
      const assets = companyAssets;
      const departmentsData = departments;

      if (
        departmentsData &&
        Array.isArray(departmentsData) &&
        assets &&
        Array.isArray(assets)
      ) {
        setDepartmentProjectsData(departmentsData);

        const departmentsWithAssets = departmentsData.filter((item: any) => {
          return assets.some(
            (asset) => asset.projectIds && asset.projectIds.includes(item.id)
          );
        });

        const dropdownData = departmentsWithAssets
          .filter((item: any) => item.name && item.name.trim() !== "")
          .map((item: any) => ({
            value: item.id.toString(), 
            label: item.name,
          }));

        setDepartmentProjects(dropdownData);
      } else {
        setDepartmentProjects([]);
        setDepartmentProjectsData([]);
      }
    } catch (error: any) {
      console.error("Process departments error:", error);
      setDepartmentProjects([]);
      setDepartmentProjectsData([]);
    } finally {
      setLoadingDepartments(false);
    }
  };

  const fetchAssetsByDepartmentProject = async (departmentProjectId: string) => {
    setCompanyAssetsLoad(true);
    try {
      const filteredAssets = companyAssets.filter(
        (asset: any) =>
          asset.projectIds &&
          asset.projectIds.includes(parseInt(departmentProjectId))
      );

      const transformedAssets = filteredAssets.map((asset) => ({
        ...asset,
      }));

      setCompanyAssetAll(transformedAssets);
      setCompanyAssetDrop(transformedAssets.map((item) => item.assetName));
    } catch (error) {
      toast.error("Failed to load assets for selected department/project");
      setCompanyAssetAll([]);
      setCompanyAssetDrop([]);
    } finally {
      setCompanyAssetsLoad(false);
    }
  };

  const handleDepartmentProjectChange = (value: string | undefined) => {
    setSelectedDepartmentProject(value);

    setCompanyAssetSelected(null);
    setSelectedEmissions("");
    setSelectedActivity(null);
    setSelectedEFactors(null);
    setSelectedUom(null);
    setInputValues({});
    setDataByActivity([]);
    SetQuantity(null);
    setCompanyAssetAll([]);
    setCompanyAssetDrop([]);

    form.setValue("assets", "");
    form.setValue("assetsType", "");
    form.setValue("activity", "");
    form.setValue("eFactors", "");
    form.setValue("uom", "");
    form.setValue("quantity", "");


    if (value) {
      fetchAssetsByDepartmentProject(value);
    }
  };

  const getEmissionSources = async (companyId: number) => {
    setSelectedEmissions("");
    setCompanyAssetsLoad(true);
    setInputValues({});
    try {
      await fetchEmissionSourceData(companyId);
    } catch (er){
      console.error("Error fetching emission sources:", er);
    }
    setCompanyAssetsLoad(false);
  };

  const selectCompanyAsset = (value: string | null) => {
    if (value) {
      const assetId = companyAssets?.find(
        (asset) => asset?.assetName == value
      )?.id;

      if (assetId && typeof assetId === "number") {
        getEmissionSources(assetId);
      }
    }
  };

  const assignDataBasedOnEmissions = (
    emission: string | null,
    activity?: any,
    eFactor?: any,
    uom?: any
  ) => {
    if (emission) {
      const filtredEmissionId = emissionsAll?.find(
        (em) => em.asset === emission
      )?.id;
      const filtredCustomFactor = associatedFactors.filter(
        (em) => em?.emissionSourceId === filtredEmissionId
      );

      const activityValues = filtredCustomFactor.map((item) => item.activity);
      const uniqueActivities = Array.from(
        new Set(activityValues.map((item) => JSON.stringify(item)))
      ).map((item) => JSON.parse(item));
      const formattedActivities = uniqueActivities.map((activity) => {
        const entries = Object.entries(activity).map(
          ([key, value]) => `${key}:${value}`
        );
        return entries.length > 1 ? `${entries.join(" || ")}` : `${entries[0]}`;
      });

      setDataActivityByEmissions(formattedActivities);
      setDataByEmissions(filtredCustomFactor);
    }

    if (activity) {
      const dataByActivity = dataByEmissions.filter((item) => {
        return Object.entries(activity).every(
          ([key, value]) => item.activity[key] === value
        );
      });
      setDataByActivity(dataByActivity);
      const eFactorsValues = dataByActivity
        .map((item) => item.eFactors)
        .filter((eFactors) => eFactors !== null);

      const uniqueEFactors = Array.from(
        new Set(eFactorsValues.map((item) => JSON.stringify(item)))
      ).map((item) => JSON.parse(item));
      const formattedEFactors = uniqueEFactors.map((eFactors) => {
        const entries = Object.entries(eFactors).map(
          ([key, value]) => `${key}:${value}`
        );
        return `${entries.join(" || ")}`;
      });

      setDataEFactorByActivity(formattedEFactors);
    }

    if (eFactor) {
      const dataByEfactor = dataByActivity.filter((item) => {
        return (
          item.eFactors &&
          Object.entries(eFactor).every(
            ([key, value]) => item.eFactors[key] === value
          )
        );
      });
      setCustomFactors(dataByEfactor);
      const UOMValues = dataByEfactor
        .map((item) => item.uom)
        .filter((uom) => uom !== null); 

      const uniqueUOM = Array.from(
        new Set(UOMValues.map((item) => JSON.stringify(item)))
      ).map((item) => JSON.parse(item));
      const formattedUOM = uniqueUOM.map((UOM) => {
        const entries = Object.entries(UOM).map(
          ([key, value]) => `${key}:${value}`
        );
        return entries.length > 1 ? `${entries.join(" || ")}` : `${entries[0]}`;
      });

      setDataUOMByActivity(formattedUOM);
    }

    if (uom) {
      const dataByUOM = associatedFactors.filter((item) => {
        return (
          item.uom &&
          Object.entries(uom).every(([key, value]) => item.uom[key] === value)
        );
      });
      setCustomFactors(dataByUOM);
      const UOMValues = dataByUOM
        .map((item) => item.uom)
        .filter((uom) => uom !== null);

      const uniqueUOM = Array.from(
        new Set(UOMValues.map((item) => JSON.stringify(item)))
      ).map((item) => JSON.parse(item));
      const formattedUOM = uniqueUOM.map((UOM) => {
        const entries = Object.entries(UOM).map(
          ([key, value]) => `${key}:${value}`
        );
        return entries.length > 1 ? `${entries.join(" || ")}` : `${entries[0]}`;
      });
    }
  };

  useEffect(() => {
    if (companyAssets.length > 0 && departments.length > 0) {
      processDepartmentProjects();
    }
  }, [companyAssets, departments]); 

  useEffect(() => {
    if (emissionSourceData) {
      setEmissionsAll(emissionSourceData.associated_emissions || []);
      const emissionsList = (
        emissionSourceData.associated_emissions || []
      ).map((el: any) => el.asset);
      setEmissions(emissionsList);
      setAssociatedFactors(emissionSourceData.associated_factors || []);
    }
  }, [emissionSourceData]);

  const refinedFormSchema = formSchema.refine(
    (data) => {
      if (selectedEFactors === "No Options") return true;
      return data.eFactors && data.eFactors.length > 0; 
    },
    {
      message: "Efactors is required",
      path: ["eFactors"],
    }
  ).refine(
    (data) => {
      if (selectedUom === "No Options") return true; 
      return data.uom && data.uom.length > 0; 
    },
    {
      message: "UOM is required",
      path: ["uom"],
    }
  ).refine(
    (data) => {
      if (dataByActivity?.[0]?.quantityKeys !== null) {
        return data.quantity !== null && data.quantity !== undefined && data.quantity !== "";
      }
      return true; 
    },
    {
      message: "Quantity is required",
      path: ["quantity"],
    }
  );


  const form = useForm<FormValues, any, FormValues>({
    resolver: zodResolver(refinedFormSchema),
    mode: "onBlur", 
    defaultValues: {
      fromDate: "",
      toDate: "",
      departmentProject: "",
      assetsType: "",
      assets: "",
      activity: "",
      eFactors: "",
      uom: "",
      quantity: "",
      reportingYear: "",
      additionalPayload: {},
      file: "",
      source_physical: "",
      source_service: "",
      location_specificity: "",
      actual_data: "",
    },
  });

  const handledFormSubmit = async (value: FormValues) => {
    try {
      setSubmitLoading(true);

      const formValues: ManualFormValues = {
        fromDate: value.fromDate,
        toDate: value.toDate,
        departmentProject: value.departmentProject,
        assetsType: value.assetsType,
        assets: value.assets,
        activity:
          selectedActivity === "No Options"
            ? {}
            : (selectedActivity as Record<string, string>) || {},
        eFactors:
          selectedEFactors === "No Options"
            ? {}
            : (selectedEFactors as Record<string, string>) || {},
        uom:
          selectedUom === "No Options"
            ? {}
            : (selectedUom as Record<string, string>) || {},
        quantity: Quantity || {}, 
        reportingYear:
          value.reportingYear === "No Options"
            ? ""
            : Number(value.reportingYear),
        additionalPayload: additionalPayloadData || {},
        file: value.file || [],
        evidenceFiles: value.file || [], // <-- Add this line
        source_physical: value.source_physical,
        source_service: value.source_service,
        location_specificity: value.location_specificity,
        actual_data: value.actual_data,
      };

      const result = await submitManualForm(formValues);

      setSubmitLoading(false);

      if (result.success) {
        toast.success(result.message || "Form Data Added Successfully");
        restAllInputs();
        getTableData("manual");
      } else {
        toast.error(result.message || "Failed to submit form");
      }
    } catch (error: any) {
      setSubmitLoading(false);
      toast.error(error.message || "An error occurred while submitting the form");
    }
  };

  const restAllInputs = () => {
    form.reset();
    
    setSelectedDepartmentProject("");
    setCompanyAssetSelected(null);
    setUploadValue(null);
    setSelectedEmissions("");
    setSelectedActivity(null);
    setSelectedEFactors(null);
    setSelectedUom(null);
    setAdditionalPayloadData(null);
    setInputValues({});
    setDataByActivity([]);
    setStartDateValue(undefined);
    setEndDateValue(undefined);
    setSelected("");
    SetQuantity(null);
  };

  const handleInputChange = (key: string, value: any, section: string) => {
    setInputValues((prev) => ({
      ...prev,
      [section]: {
        ...prev[section],
        [key]: value,
      },
    }));
  };

  const handleSaveAdditionalPayload = (item: string) => {
    switch (item) {
      case "quantityKeys":
        SetQuantity(inputValues?.quantityKeys);
        setIsQuantityModalOpen(false);
        form.setValue("quantity", inputValues?.quantityKeys, { shouldValidate: true });
        break;
      case "additional_payload":
        setAdditionalPayloadData(inputValues?.additional_payload);
        setIsPayloadModalOpen(false);
        form.setValue("additionalPayload", inputValues?.additional_payload, { shouldValidate: true });
        break;
      default:
        break;
    }
  };
  const { t } = useTranslation();


  return (
    <>
      {loading ? (
        <Spinner />
      ) : AssetsError ? (
        <h1 className="capitalize text-center">{AssetsError}</h1>
      ) : (
        <Form {...form}>
          <form
            className="block w-full dark:bg-[var(--bg-elevated)] px-10 py-4 shadow-md rounded-xl bg-white "
            onSubmit={form.handleSubmit(handledFormSubmit)}
          >
            <span className="notes1"></span>
            <span className="notes2"></span>
            <span className="notes3"></span>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 sm:gap-x-5 md:gap-x-10 lg:gap-x-28 gap-y-10 text-start">

              <FormField
                control={form.control}
                name="fromDate"
                render={({ field }) => (
                  <FormItem className="From-Dates flex flex-col gap-1.5">
                    <DatePicker
                      label="From"
                      placeholder="DD/MM/YYYY"
                      value={startDateValue || undefined}
                      onChange={(date) => {
                        setStartDateValue(date || undefined);
                        field.onChange(date ? dayjs(date).format("DD/MM/YYYY") : "");
                      }}
                      className={cn(form.formState.errors.fromDate && "border-red-500")}
                    />
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="toDate"
                render={({ field }) => (
                  <FormItem className="To-Dates flex flex-col gap-1.5">
                    <DatePicker
                      label="To"
                      className={cn(form.formState.errors.toDate && "border-red-500")}
                      placeholder="DD/MM/YYYY"
                      value={endDateValue || undefined}
                      onChange={(date) => {
                        setEndDateValue(date ?? undefined);
                        field.onChange(date ? dayjs(date).format("DD/MM/YYYY") : "");
                      }}
                    />
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="departmentProject"
                render={({ field }) => (
                  <FormItem className="Departments-Projects flex flex-col gap-1.5">
                    <FormLabel className="text-sm font-medium">
                      Departments/Projects
                    </FormLabel>
                    <Select
                      onValueChange={(value) => {
                        field.onChange(value); // Update RHF
                        handleDepartmentProjectChange(value);
                      }}
                      value={field.value}
                      disabled={loadingDepartments}
                    >
                      <FormControl>
                        <SelectTrigger
                          className={cn(
                            "border-neutral-300",
                            form.formState.errors.departmentProject &&
                              "border-red-500"
                          )}
                        >
                          <SelectValue
                            placeholder={
                              loadingDepartments
                                ? "Loading departments..."
                                : "Choose Department/Project"
                            }
                          />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {departmentProjects.map((item) => (
                          <SelectItem key={item.value} value={item.value}>
                            {item.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {companyAssetsLoad ? (
                <div className="col-span-1 md:col-span-2 lg:col-span-3">
                  <Spinner />
                </div>
              ) : (
                <FormField
                  control={form.control}
                  name="assets"
                  render={({ field }) => (
                    <FormItem className="Assets-collect flex flex-col gap-1.5">
                      <FormLabel className="text-sm font-medium">Assets</FormLabel>
                      <Select
                        onValueChange={(value) => {
                          if (value === "No Option") return;
                          field.onChange(value); // Update RHF
                          setCompanyAssetSelected(value);
                          selectCompanyAsset(value);
                          setSelectedEmissions("");
                          setSelectedActivity(null);
                          setSelectedEFactors(null);
                          setSelectedUom(null);
                          SetQuantity(null);
                          setInputValues({});
                          setDataByActivity([]);
                          form.setValue("assetsType", "");
                          form.setValue("activity", "");
                          form.setValue("eFactors", "");
                          form.setValue("uom", "");
                        }}
                        value={field.value || ""}
                        disabled={!selectedDepartmentProject || companyAssetsLoad}
                      >
                        <FormControl>
                          <SelectTrigger
                            className={cn(
                              "border-neutral-300",
                              form.formState.errors.assets && "border-red-500"
                            )}
                          >
                            <SelectValue
                              placeholder={
                                selectedDepartmentProject
                                  ? "Choose Asset"
                                  : "Select Department/Project first"
                              }
                            />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {companyAssetDrop.length === 0 ? (
                            <SelectItem value="No Option" disabled>
                              No Option
                            </SelectItem>
                          ) : (
                            companyAssetDrop.map((item) => (
                              <SelectItem key={item} value={item}>
                                {item}
                              </SelectItem>
                            ))
                          )}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              )}

              {!companyAssetsLoad && (
                <>
                  <FormField
                    control={form.control}
                    name="assetsType"
                    render={({ field }) => (
                      <FormItem className="Emission-Source flex flex-col gap-1.5">
                        <FormLabel className="text-sm font-medium">
                          Emission Source
                        </FormLabel>
                        <TooltipProvider>
                          <Tooltip>
                            <TooltipTrigger asChild>
                              <div>
                                <Select
                                  onValueChange={(value) => {
                                    field.onChange(value); 
                                    setSelectedEmissions(value || "");
                                    assignDataBasedOnEmissions(value);
                                    setInputValues({});
                                    setSelectedActivity(null);
                                    setSelectedEFactors(null);
                                    setSelectedUom(null);
                                    SetQuantity(null);
                                    setDataByActivity([]);
                                    setAdditionalPayload({});
                                    form.setValue("activity", "");
                                    form.setValue("eFactors", "");
                                    form.setValue("uom", "");
                                  }}
                                  value={field.value}
                                  disabled={
                                    emissions.length === 0 ||
                                    !companyAssetSelected
                                  }
                                >
                                  <FormControl>
                                    <SelectTrigger
                                      className={cn(
                                        "border-neutral-300",
                                        form.formState.errors.assetsType &&
                                          "border-red-500"
                                      )}
                                    >
                                      <SelectValue placeholder="Choose" />
                                    </SelectTrigger>
                                  </FormControl>
                                  <SelectContent>
                                    {emissions.map((item) => (
                                      <SelectItem key={item} value={item}>
                                        {item}
                                      </SelectItem>
                                    ))}
                                  </SelectContent>
                                </Select>
                              </div>
                            </TooltipTrigger>
                            <TooltipContent
                              side="top"
                              className="bg-foreground text-background rounded-md p-2"
                            >
                              <span className="capitalize flex justify-center text-center">
                                please select asset first
                              </span>
                            </TooltipContent>
                          </Tooltip>
                        </TooltipProvider>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="activity"
                    render={({ field }) => (
                      <FormItem className="flex flex-col gap-1.5">
                        <FormLabel className="text-sm font-medium">
                          Activity
                        </FormLabel>
                        <TooltipProvider>
                          <Tooltip>
                            <TooltipTrigger asChild>
                              <div>
                                <Select
                                  onValueChange={(e) => {
                                    field.onChange(e);
                                    if (e) {
                                      if (e === "No Options") {
                                        setSelectedActivity("No Options");
                                      } else {
                                        const activity: Record<string, string> =
                                          {};
                                        e.split(" || ").forEach((pair) => {
                                          const firstColonIndex =
                                            pair.indexOf(":");
                                          if (firstColonIndex !== -1) {
                                            const key = pair
                                              .substring(0, firstColonIndex)
                                              .trim();
                                            const value = pair
                                              .substring(firstColonIndex + 1)
                                              .trim();
                                            activity[key] = value;
                                          }
                                        });
                                        setSelectedActivity(activity);
                                        assignDataBasedOnEmissions(
                                          null,
                                          activity
                                        );
                                      }
                                    } else {
                                      setSelectedActivity(null);
                                      SetQuantity(null);
                                      setDataByActivity([]);
                                      setAdditionalPayload({});
                                      setInputValues({});
                                    }
                                    setSelectedEFactors(null);
                                    setSelectedUom(null);
                                    form.setValue("eFactors", "");
                                    form.setValue("uom", "");
                                  }}
                                  value={field.value}
                                  disabled={!selectedEmissions}
                                >
                                  <FormControl>
                                    <SelectTrigger
                                      className={cn(
                                        "border-neutral-300",
                                        form.formState.errors.activity &&
                                          "border-red-500"
                                      )}
                                    >
                                      <SelectValue placeholder="Choose" />
                                    </SelectTrigger>
                                  </FormControl>
                                  <SelectContent>
                                    {dataActivityByEmissions?.length > 0 ? (
                                      dataActivityByEmissions.map((item) => (
                                        <SelectItem key={item} value={item}>
                                          {item}
                                        </SelectItem>
                                      ))
                                    ) : (
                                      <SelectItem value="No Options">
                                        No Options
                                      </SelectItem>
                                    )}
                                  </SelectContent>
                                </Select>
                              </div>
                            </TooltipTrigger>
                            {!selectedEmissions ||
                            dataByEmissions.length === 0 ? (
                              <TooltipContent
                                side="top"
                                className="bg-foreground text-background rounded-md p-2"
                              >
                                <p className="capitalize text-center">
                                  There is no Custom Factor in this Emission
                                  Source
                                </p>
                              </TooltipContent>
                            ) : null}
                          </Tooltip>
                        </TooltipProvider>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="eFactors"
                    render={({ field }) => (
                      <FormItem className="E-Factors flex flex-col gap-1.5">
                        <FormLabel className="text-sm font-medium">
                          E-Factors
                        </FormLabel>
                        <Select
                          onValueChange={(e) => {
                            field.onChange(e); 
                            if (e) {
                              if (e === "No Options") {
                                setSelectedEFactors("No Options");
                                assignDataBasedOnEmissions(
                                  null,
                                  null,
                                  "No Options"
                                );
                              } else {
                                const eFactors: Record<string, string> = {};
                                e.split(" || ").forEach((pair) => {
                                  const firstColonIndex = pair.indexOf(":");
                                  if (firstColonIndex !== -1) {
                                    const key = pair
                                      .substring(0, firstColonIndex)
                                      .trim();
                                    const value = pair
                                      .substring(firstColonIndex + 1)
                                      .trim();
                                    eFactors[key] = value;
                                  }
                                });
                                setSelectedEFactors(eFactors);
                                assignDataBasedOnEmissions(
                                  null,
                                  null,
                                  eFactors
                                );
                              }
                            } else {
                              setSelectedEFactors(null);
                            }
                          }}
                          value={field.value}
                          disabled={!selectedActivity}
                        >
                          <FormControl>
                            <SelectTrigger
                              className={cn(
                                "border-neutral-300",
                                form.formState.errors.eFactors &&
                                  "border-red-500"
                              )}
                            >
                              <SelectValue placeholder="Choose" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {dataEFactorByActivity?.length > 0 ? (
                              dataEFactorByActivity.map((item) => (
                                <SelectItem key={item} value={item}>
                                  {item}
                                </SelectItem>
                              ))
                            ) : (
                              <SelectItem value="No Options">
                                No Options
                              </SelectItem>
                            )}
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="uom"
                    render={({ field }) => (
                      <FormItem className="UOM flex flex-col gap-1.5">
                        <FormLabel className="text-sm font-medium">UOM</FormLabel>
                        <Select
                          onValueChange={(e) => {
                            field.onChange(e); // Update RHF
                            if (e) {
                              if (e === "No Options") {
                                setSelectedUom("No Options");
                                assignDataBasedOnEmissions(
                                  null,
                                  null,
                                  null,
                                  "No Options"
                                );
                              } else {
                                const UOM: Record<string, string> = {};
                                e.split(" || ").forEach((pair) => {
                                  const firstColonIndex = pair.indexOf(":");
                                  if (firstColonIndex !== -1) {
                                    const key = pair
                                      .substring(0, firstColonIndex)
                                      .trim();
                                    const value = pair
                                      .substring(firstColonIndex + 1)
                                      .trim();
                                    UOM[key] = value;
                                  }
                                });
                                setSelectedUom(UOM);
                                assignDataBasedOnEmissions(null, null, null, UOM);
                              }
                            } else {
                              setSelectedUom(null);
                            }
                          }}
                          value={field.value}
                          disabled={!selectedActivity || !selectedEFactors}
                        >
                          <FormControl>
                            <SelectTrigger
                              className={cn(
                                "border-neutral-300",
                                form.formState.errors.uom && "border-red-500"
                              )}
                            >
                              <SelectValue placeholder="Choose" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {dataUOMByActivity?.length > 0 ? (
                              dataUOMByActivity.map((item) => (
                                <SelectItem key={item} value={item}>
                                  {item}
                                </SelectItem>
                              ))
                            ) : (
                              <SelectItem value="No Options">
                                No Options
                              </SelectItem>
                            )}
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <div className="flex items-start justify-end flex-col gap-1.5">
                    <label className="text-sm font-medium opacity-0">
                      Quantity (Hidden Label)
                    </label>
                    <Dialog
                      open={isQuantityModalOpen}
                      onOpenChange={setIsQuantityModalOpen}
                    >
                      <TooltipProvider>
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <DialogTrigger asChild>
                              <Button
                                type="button"
                                disabled={
                                  !selectedActivity ||
                                  dataByActivity?.[0]?.quantityKeys === null
                                }
                                size="lg"
                                className={`relative z-10 w-full bg-[var(--bg-brand-light)] hover:bg-[var(--bg-brand-light)] text-[var(--text-primary)] font-bold text-lg ${
                                  form.formState.errors?.quantity
                                    ? "bg-destructive hover:bg-destructive text-[var(--text-on-accent)]"
                                    : ""
                                } ${
                                  selectedActivity === null
                                    ? "cursor-not-allowed text-muted hover:text-muted"
                                    : "cursor-pointer hover:text-primary"
                                }`}
                              >
                                + {t("Add Quantity")}
                                {Quantity !== undefined && Quantity !== null && (
                                  <IoIosCheckmarkCircle
                                    className="absolute text-white top-1 right-1 z-20"
                                    color="white"
                                  />
                                )}
                              </Button>
                            </DialogTrigger>
                          </TooltipTrigger>
                          <TooltipContent>
                            <span className="capitalize flex justify-center">
                              there is no Quantity
                            </span>
                          </TooltipContent>
                        </Tooltip>
                      </TooltipProvider>
                      <DialogContent>
                        <DialogHeader>
                          <DialogTitle>Add Quantity</DialogTitle>
                        </DialogHeader>
                        <ManualInputPopUp
                          data={dataByActivity?.[0]?.quantityKeys}
                          onInputChange={(key: string, value: any) =>
                            handleInputChange(key, value, "quantityKeys")
                          }
                          handleInputChange={(key: string, value: any) =>
                            handleInputChange(key, value, "quantityKeys")
                          }
                          title="Add Quantity"
                          item="quantityKeys"
                          inputValues={inputValues}
                          customFactors={dataByActivity}
                          initialValues={inputValues?.quantityKeys || {}}
                        />
                        <DialogFooter>
                          <Button
                            variant="outline"
                            onClick={() => setIsQuantityModalOpen(false)}
                          >
                            Cancel
                          </Button>
                          <Button
                            onClick={() =>
                              handleSaveAdditionalPayload("quantityKeys")
                            }
                          >
                            Save
                          </Button>
                        </DialogFooter>
                      </DialogContent>
                    </Dialog>
                    {form.formState.errors.quantity && (
                      <p className="text-sm text-red-500 capitalize">
                        {String(
                          form.formState.errors.quantity?.message ??
                            form.formState.errors.quantity
                        )}
                      </p>
                    )}
                  </div>

                  <FormField
                    control={form.control}
                    name="reportingYear"
                    render={({ field }) => (
                      <FormItem className="Reporting-Year flex flex-col gap-1.5">
                        <FormLabel className="text-sm font-medium">
                          Reporting Year
                        </FormLabel>
                        <Select
                          onValueChange={field.onChange}
                          value={field.value}
                          disabled={
                            !selectedActivity ||
                            !dataByActivity?.length ||
                            selectedActivity === "No Options"
                          }
                        >
                          <FormControl>
                            <SelectTrigger
                              className={cn(
                                "border-neutral-300",
                                form.formState.errors.reportingYear &&
                                  "border-red-500"
                              )}
                            >
                              <SelectValue placeholder="Enter Year..." />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {dataByActivity?.[0]?.emissionValueByYear
                              ?.length > 0 ? (
                              dataByActivity[0].emissionValueByYear
                                .map((item: any) => item.year.toString())
                                .sort(
                                  (a: string, b: string) =>
                                    parseInt(b) - parseInt(a)
                                )
                                .map((year: string) => (
                                  <SelectItem key={year} value={year}>
                                    {year}
                                  </SelectItem>
                                ))
                            ) : (
                              <SelectItem value="no-years-placeholder" disabled>
                                No Years
                              </SelectItem>
                            )}
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="location_specificity"
                    render={({ field }) => (
                      <FormItem className="Location-Specificity flex flex-col gap-1.5">
                        <FormLabel className="text-sm font-medium">
                          Location Specificity
                        </FormLabel>
                        <Select
                          onValueChange={field.onChange}
                          value={field.value}
                        >
                          <FormControl>
                            <SelectTrigger
                              className={cn(
                                "border-neutral-300",
                                form.formState.errors.location_specificity &&
                                  "border-red-500"
                              )}
                            >
                              <SelectValue placeholder="Choose" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {allItemSpecificities?.location_specificity
                              ?.filter((item: any) => item.location)
                              .map((item: any) => (
                                <SelectItem
                                  key={item.location}
                                  value={item.location}
                                >
                                  {item.location}
                                </SelectItem>
                              ))}
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="source_physical"
                    render={({ field }) => (
                      <FormItem className="Source-Physical flex flex-col gap-1.5">
                        <FormLabel className="text-sm font-medium">
                          Source Physical
                        </FormLabel>
                        <Select
                          onValueChange={field.onChange}
                          value={field.value}
                        >
                          <FormControl>
                            <SelectTrigger
                              className={cn(
                                "border-neutral-300",
                                form.formState.errors.source_physical &&
                                  "border-red-500"
                              )}
                            >
                              <SelectValue placeholder="Choose" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {allItemSpecificities?.source_physical
                              ?.filter((item: any) => item.source)
                              .map((item: any) => (
                                <SelectItem
                                  key={item.source}
                                  value={item.source}
                                >
                                  {item.source}
                                </SelectItem>
                              ))}
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="source_service"
                    render={({ field }) => (
                      <FormItem className="Source-Service flex flex-col gap-1.5">
                        <FormLabel className="text-sm font-medium">
                          Source Service
                        </FormLabel>
                        <Select
                          onValueChange={field.onChange}
                          value={field.value}
                        >
                          <FormControl>
                            <SelectTrigger
                              className={cn(
                                "border-neutral-300",
                                form.formState.errors.source_service &&
                                  "border-red-500"
                              )}
                            >
                              <SelectValue placeholder="Choose" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {allItemSpecificities?.source_service
                              ?.filter((item: any) => item.source)
                              .map((item: any) => (
                                <SelectItem
                                  key={item.source}
                                  value={item.source}
                                >
                                  {item.source}
                                </SelectItem>
                              ))}
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <div className="flex items-end">
                    <Dialog
                      open={isPayloadModalOpen}
                      onOpenChange={setIsPayloadModalOpen}
                    >
                      <TooltipProvider>
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <DialogTrigger asChild>
                              <Button
                                type="button"
                                disabled={
                                  dataByActivity?.length === 0 ||
                                  dataByActivity?.[0]?.additionalPayload ===
                                    null
                                }
                                className={`w-full Additional-Payload bg-[var(--bg-brand-light)] hover:bg-[var(--bg-brand-light)] text-[var(--text-primary)] font-bold text-lg ${
                                  form.formState.errors?.additionalPayload
                                    ? "bg-destructive hover:bg-destructive text-[var(--text-on-accent)]"
                                    : ""
                                } ${
                                  dataByActivity?.length === 0 ||
                                  dataByActivity?.[0]?.additionalPayload ===
                                    null
                                    ? "cursor-not-allowed text-muted hover:text-muted"
                                    : "cursor-pointer hover:text-primary"
                                }`}
                              >
                                + {t("Add Additional Payload")}
                              </Button>
                            </DialogTrigger>
                          </TooltipTrigger>
                          {dataByActivity?.length !== 0 &&
                            dataByActivity?.[0]?.additionalPayload === null && (
                              <TooltipContent>
                                <span className="capitalize flex justify-center">
                                  there is no additionalPayload
                                </span>
                              </TooltipContent>
                            )}
                        </Tooltip>
                      </TooltipProvider>
                      <DialogContent>
                        <DialogHeader>
                          <DialogTitle>Add Additional Payload</DialogTitle>
                        </DialogHeader>
                        <ManualInputPopUp
                          data={dataByActivity?.[0]?.additionalPayload}
                          opened={isPayloadModalOpen}
                          close={() => setIsPayloadModalOpen(false)}
                          handleSaveAdditionalPayload={handleSaveAdditionalPayload}
                          t={t}
                          onInputChange={(key: string, value: any) =>
                            handleInputChange(key, value, "additional_payload")
                          }
                          handleInputChange={(key: string, value: any) =>
                            handleInputChange(key, value, "additional_payload")
                          }
                          title="Add Additional Payload"
                          item="additional_payload"
                          inputValues={inputValues}
                          customFactors={dataByActivity}
                          initialValues={inputValues?.additional_payload || {}}
                        />
                        <DialogFooter>
                          <Button
                            variant="outline"
                            onClick={() => setIsPayloadModalOpen(false)}
                          >
                            Cancel
                          </Button>
                          <Button
                            onClick={() =>
                              handleSaveAdditionalPayload(
                                "additional_payload"
                              )
                            }
                          >
                            Save
                          </Button>
                        </DialogFooter>
                      </DialogContent>
                    </Dialog>
                  </div>

                  <FormField
                    control={form.control}
                    name="file"
                    render={({ field }) => (
                      <FormItem className="Evidence flex flex-col gap-1.5">
                        <Label
                          htmlFor="upload_file"
                          className="text-sm font-medium"
                        >
                          Evidence
                        </Label>
                        <TooltipProvider>
                          <Tooltip>
                            <TooltipTrigger asChild>
                              <div className="relative">
                                <MdOutlineUploadFile className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400 outline-cyan-400" />
                                <FormControl>
                                  <Input
                                    id="upload_file"
                                    type="file"
                                    placeholder="File.pdf"
                                    className={`truncate pl-9 ${
                                      form.formState.errors.file
                                        ? "border-red-500"
                                        : "border-primary"
                                    } focus-visible:ring-primary`}
                                    onChange={(
                                      event: React.ChangeEvent<HTMLInputElement>
                                    ) => {
                                      field.onChange(
                                        event.currentTarget.files
                                      );
                                      setUploadValue(event.currentTarget.files);
                                    }}
                                    multiple
                                  />
                                </FormControl>
                              </div>
                            </TooltipTrigger>
                            {(!uploadValue || uploadValue.length === 0) && (
                              <TooltipContent>
                                <span className="capitalize">
                                  You can Select many Files Click CTRL...
                                </span>
                              </TooltipContent>
                            )}
                          </Tooltip>
                        </TooltipProvider>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="actual_data"
                    render={({ field }) => (
                      <FormItem className="flex flex-col Actual-Estimate-Data justify-center items-center md:items-start md:col-span-1 gap-2">
                        <FormLabel className="lg:text-nowrap text-sm font-medium">
                          Actual / Estimate data
                        </FormLabel>
                        <FormControl>
                          <RadioGroup
                            onValueChange={(value) => {
                              field.onChange(value); // Update RHF
                              setSelected(
                                value as "actual" | "estimate" | ""
                              );
                            }}
                            value={field.value}
                            className="flex flex-row gap-5"
                          >
                            <FormItem className="flex items-center space-x-2">
                              <FormControl>
                                <RadioGroupItem value="actual" id="actual" />
                              </FormControl>
                              <Label
                                htmlFor="actual"
                                className="text-sm font-medium leading-none cursor-pointer"
                              >
                                Actual
                              </Label>
                            </FormItem>
                            <FormItem className="flex items-center space-x-2">
                              <FormControl>
                                <RadioGroupItem
                                  value="estimate"
                                  id="estimate"
                                />
                              </FormControl>
                              <Label
                                htmlFor="estimate"
                                className="text-sm font-medium leading-none cursor-pointer"
                              >
                                Estimate
                              </Label>
                            </FormItem>
                          </RadioGroup>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <div className="flex items-end ">
                    <Button
                      type={submitLoading ? "reset" : "submit"}
                      title={submitLoading ? "Submitting..." : "Submit form"}
                      className="w-full Click-Confirm-Button bg-primary text-[var(--text-on-accent)] font-bold text-md"
                      disabled={submitLoading} // Disable button when loading
                    >
                      {submitLoading ? (
                        <Spinner />
                      ) : (
                        <span className="flex items-center ">
                          <FaRegCircleCheck className="me-1" /> {t("Confirm")}
                        </span>
                      )}
                    </Button>
                  </div>
                </>
              )}
            </div>
          </form>
        </Form>
      )}
    </>
  );
}