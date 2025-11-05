"use client";

import { Spinner } from "@/components/ui/spinner";
import { useNetZeroStore } from "@/lib/stores/netZeroStore";
import type {
  ManualFormProps,
  ManualFormValues,
} from "@/lib/types/collect.types";

// --- [CHANGED] Replaced @mantine/form with react-hook-form and zod
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
// --- [CHANGED] Replaced @mantine/notifications with sonner
import { toast } from "sonner";

import dayjs from "dayjs";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { FaCalendarDay } from "react-icons/fa";
import { FaRegCircleCheck } from "react-icons/fa6";
import { IoIosArrowDown, IoIosCheckmarkCircle } from "react-icons/io";
import { MdOutlineUploadFile } from "react-icons/md";
import ManualInputPopUp from "./ManualInputPopUp";
import { DatePicker } from "@/components/date-picker";

// --- [ADDED] shadcn/ui Form components
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
// --- [ADDED] shadcn/ui Dialog components
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
// Checkbox is not used, but leaving in case
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label"; // Label is used by FormLabel, but also standalone
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { cn } from "@/lib/utils";

// --- [CHANGED] Use zod schema for validation
const formSchema = z.object({
  fromDate: z.string().min(1, "Start Date is required"),
  toDate: z.string().min(1, "End Date is required"),
  departmentProject: z.string().min(1, "Department/Project is required"),
  assetsType: z.string().min(1, "Assets Type is required"),
  assets: z.string().min(1, "Assets is required"),
  activity: z.string().min(1, "Activity is required"),
  // Custom refinements for conditional validation
  eFactors: z.string(), // We will refine this later
  uom: z.string(), // We will refine this later
  quantity: z.any(), // We will refine this later
  reportingYear: z.string().min(1, "Reporting Years required"),
  source_physical: z.string().min(1, "Source Physical required"),
  source_service: z.string().min(1, "Source Service required"),
  location_specificity: z.string().min(1, "Location Specificity required"),
  file: z.any().refine(val => val && (val.length > 0 || (val instanceof FileList && val.length > 0)), "Evidence file is required"),
  actual_data: z.string().min(1, "Please select Actual or Estimate"),
  additionalPayload: z.record(z.any()).optional().nullable(),
});

// Define type for form values from schema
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
  const [startDateValue, setStartDateValue] = useState<Date | null>(null);
  const [endDateValue, setEndDateValue] = useState<Date | null>(null);
  const [selected, setSelected] = useState<"actual" | "estimate" | "">("");

  // Department/Project related states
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

  // Assets related states
  const [CompanyAssetAll, setCompanyAssetAll] = useState<any[]>([]);
  const [companyAssetDrop, setCompanyAssetDrop] = useState<string[]>([]);
  const [companyAssetSelected, setCompanyAssetSelected] = useState<
    string | null
  >(null);
  const [companyAssetsLoad, setCompanyAssetsLoad] = useState<boolean>(false);

  // emissions
  const [emissionsAll, setEmissionsAll] = useState<any[]>([]);
  // FIX: Changed state type from string to string[] to match data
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

  // --- [CHANGED] Modal hooks replaced with state
  const [isPayloadModalOpen, setIsPayloadModalOpen] = useState(false);
  const [isQuantityModalOpen, setIsQuantityModalOpen] = useState(false);

  // Use Zustand store data instead of local fetchAllAssets
  const getAssetsData = () => {
    return companyAssets;
  };

  // Process departments and projects - using Zustand store data (no async calls to prevent loops)
  const processDepartmentProjects = () => {
    setLoadingDepartments(true);
    try {
      // Use store data directly
      const assets = companyAssets;
      const departmentsData = departments;

      if (
        departmentsData &&
        Array.isArray(departmentsData) &&
        assets &&
        Array.isArray(assets)
      ) {
        // Store full data for ID mapping
        setDepartmentProjectsData(departmentsData);

        // Filter departments/projects that have assets attached to them
        const departmentsWithAssets = departmentsData.filter((item: any) => {
          // Check if any asset has this department/project ID in its projectIds array
          return assets.some(
            (asset) => asset.projectIds && asset.projectIds.includes(item.id)
          );
        });

        // Create dropdown data with value as ID and label as name
        const dropdownData = departmentsWithAssets
          .filter((item: any) => item.name && item.name.trim() !== "")
          .map((item: any) => ({
            value: item.id.toString(), // Use ID as value
            label: item.name, // Use name as label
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

  // Fetch assets based on selected department/project - using Zustand store data
  const fetchAssetsByDepartmentProject = async (departmentProjectId: string) => {
    setCompanyAssetsLoad(true);
    try {
      // Filter assets that belong to the selected department/project using store data
      const filteredAssets = companyAssets.filter(
        (asset: any) =>
          asset.projectIds &&
          asset.projectIds.includes(parseInt(departmentProjectId))
      );

      // Transform the filtered assets to match the expected format
      const transformedAssets = filteredAssets.map((asset) => ({
        ...asset,
        id: asset.id,
        assetName: asset.assetName,
      }));

      setCompanyAssetAll(transformedAssets);
      setCompanyAssetDrop(transformedAssets.map((item) => item.assetName));
    } catch (error) {
      // --- [CHANGED] Replaced showNotification with toast
      toast.error("Failed to load assets for selected department/project");
      setCompanyAssetAll([]);
      setCompanyAssetDrop([]);
    } finally {
      setCompanyAssetsLoad(false);
    }
  };

  // Handle department/project selection
  const handleDepartmentProjectChange = (value: string | undefined) => {
    setSelectedDepartmentProject(value);

    // Reset all dependent states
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

    // --- [ADDED] Reset RHF fields
    form.setValue("assets", null as any);
    form.setValue("assetsType", "");
    form.setValue("activity", "");
    form.setValue("eFactors", "");
    form.setValue("uom", "");
    form.setValue("quantity", "");


    // Fetch assets for the selected department/project
    if (value) {
      fetchAssetsByDepartmentProject(value);
    }
  };

  // call emission source based on company asset id using Zustand store
  const getEmissionSources = async (companyId: number) => {
    setSelectedEmissions("");
    setCompanyAssetsLoad(true);
    setInputValues({});
    try {
      // Use Zustand store method instead of direct API call
      await fetchEmissionSourceData(companyId);
      // The emission source data will be available in the store's emissionSourceData state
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

      // استخراج الأنشطة الفريدة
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
      // فلترة eFactors غير null
      const eFactorsValues = dataByActivity
        .map((item) => item.eFactors)
        .filter((eFactors) => eFactors !== null);

      // تنسيق eFactors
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
        .filter((uom) => uom !== null); // تجاهل null

      // تنسيق UOM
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
        .filter((uom) => uom !== null); // تجاهل null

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

  // Process departments when store data is available
  useEffect(() => {
    if (companyAssets.length > 0 && departments.length > 0) {
      processDepartmentProjects();
    }
  }, [companyAssets, departments]); // Process when store data changes

  // Sync emission source data from store to local state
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

  // --- [CHANGED] Switched to react-hook-form
  // We add dynamic refinements to the schema
  const refinedFormSchema = formSchema.refine(
    (data) => {
      if (selectedEFactors === "No Options") return true; // Not required
      return data.eFactors && data.eFactors.length > 0; // Required
    },
    {
      message: "Efactors is required",
      path: ["eFactors"],
    }
  ).refine(
    (data) => {
      if (selectedUom === "No Options") return true; // Not required
      return data.uom && data.uom.length > 0; // Required
    },
    {
      message: "UOM is required",
      path: ["uom"],
    }
  ).refine(
    (data) => {
      if (dataByActivity?.[0]?.quantityKeys !== null) {
         // Required
        return data.quantity !== null && data.quantity !== undefined && data.quantity !== "";
      }
      return true; // Not required
    },
    {
      message: "Quantity is required",
      path: ["quantity"],
    }
  );


  const form = useForm<FormValues>({
    resolver: zodResolver(refinedFormSchema),
    mode: "onBlur", // Validate on blur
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

      // Prepare form values in the expected format
      const formValues: ManualFormValues = {
        fromDate: value.fromDate,
        toDate: value.toDate,
        departmentProject: value.departmentProject,
        assetsType: value.assetsType,
        assets: value.assets || "",
        // Use the STATE variables which hold the objects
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
        quantity: Quantity || {}, // Use the state variable `Quantity` set from modal
        reportingYear:
          value.reportingYear === "No Options"
            ? (null as any)
            : Number(value.reportingYear) || (null as any),
        additionalPayload: additionalPayloadData || (null as any), // Use state `additionalPayloadData`
        file: value.file || [],
        evidenceFiles: value.file || [],
        source_physical: value.source_physical,
        source_service: value.source_service,
        location_specificity: value.location_specificity,
        actual_data: value.actual_data,
      };

      // Use the Zustand store to submit the form
      const result = await submitManualForm(formValues);

      setSubmitLoading(false);

      if (result.success) {
        // --- [CHANGED] Replaced showNotification with toast
        toast.success(result.message || "Form Data Added Successfully");
        restAllInputs();
        getTableData("manual");
      } else {
        // --- [CHANGED] Replaced showNotification with toast
        toast.error(result.message || "Failed to submit form");
      }
    } catch (error: any) {
      setSubmitLoading(false);
      // --- [CHANGED] Replaced showNotification with toast
      toast.error(error.message || "An error occurred while submitting the form");
    }
  };

  // rest All Inputs Fun
  const restAllInputs = () => {
    // --- [ADDED] Reset react-hook-form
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
    setStartDateValue(null);
    setEndDateValue(null);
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
                        setStartDateValue(date || null);
                        field.onChange(date ? dayjs(date).format("DD/MM/YYYY") : "");
                      }}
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
                      className=""
                      placeholder="DD/MM/YYYY"
                      value={endDateValue || undefined}
                      onChange={(date) => {
                        setEndDateValue(date || null);
                        field.onChange(date ? dayjs(date).format("DD/MM/YYYY") : "");
                      }}
                    />
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* --- Departments/Projects --- */}
              {/* --- [CHANGED] Wrapped in FormField --- */}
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

              {/* --- Assets --- */}
              {companyAssetsLoad ? (
                <div className="col-span-1 md:col-span-2 lg:col-span-3">
                  <Spinner />
                </div>
              ) : (
                // --- [CHANGED] Wrapped in FormField ---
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
                          // --- [ADDED] Reset dependent fields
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
                  {/* --- Emission Source --- */}
                  {/* --- [CHANGED] Wrapped in FormField --- */}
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
                                    field.onChange(value); // Update RHF
                                    setSelectedEmissions(value || "");
                                    assignDataBasedOnEmissions(value);
                                    setInputValues({});
                                    setSelectedActivity(null);
                                    setSelectedEFactors(null);
                                    setSelectedUom(null);
                                    SetQuantity(null);
                                    setDataByActivity([]);
                                    setAdditionalPayload({});
                                    // --- [ADDED] Reset dependent fields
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

                  {/* --- Activity Selection --- */}
                  {/* --- [CHANGED] Wrapped in FormField --- */}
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
                                    field.onChange(e); // Update RHF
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
                                    // --- [ADDED] Reset dependent fields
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

                  {/* --- E-Factors Selection --- */}
                  {/* --- [CHANGED] Wrapped in FormField --- */}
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
                            field.onChange(e); // Update RHF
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

                  {/* --- UOM Selection --- */}
                  {/* --- [CHANGED] Wrapped in FormField --- */}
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

                  {/* --- Quantity Button --- */}
                  {/* --- [CHANGED] Wrapped in Dialog --- */}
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
                                // onClick={QuantityOpen} // Removed, DialogTrigger handles this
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
                      {/* --- [ADDED] Dialog Content --- */}
                      <DialogContent>
                        <DialogHeader>
                          <DialogTitle>Add Quantity</DialogTitle>
                        </DialogHeader>
                        {/* Assuming ManualInputPopUp is the content */}
                        <ManualInputPopUp
                          opened={isQuantityModalOpen}
                          close={() => setIsQuantityModalOpen(false)}
                          handleSaveAdditionalPayload={handleSaveAdditionalPayload}
                          t={t}
                          handleInputChange={(key: string, value: any) =>
                            handleInputChange(key, value, "quantityKeys")
                          }
                          title="Add Quantity"
                          item="quantityKeys"
                          inputValues={inputValues}
                          customFactors={dataByActivity}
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
                    {/* --- [ADDED] Manual error display for modal-driven field --- */}
                    {form.formState.errors.quantity && (
                      <p className="text-sm text-red-500 capitalize">
                        {typeof form.formState.errors.quantity.message === 'string' 
                          ? form.formState.errors.quantity.message 
                          : String(form.formState.errors.quantity.message || '')}
                      </p>
                    )}
                  </div>

                  {/* --- Reporting Year --- */}
                  {/* --- [CHANGED] Wrapped in FormField --- */}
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

                  {/* --- Location Specificity --- */}
                  {/* --- [CHANGED] Wrapped in FormField --- */}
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

                  {/* --- Source Physical --- */}
                  {/* --- [CHANGED] Wrapped in FormField --- */}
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

                  {/* --- Source Service --- */}
                  {/* --- [CHANGED] Wrapped in FormField --- */}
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

                  {/* --- Additional Payload Button --- */}
                  {/* --- [CHANGED] Wrapped in Dialog --- */}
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
                                // onClick={open} // Removed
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
                      {/* --- [ADDED] Dialog Content --- */}
                      <DialogContent>
                        <DialogHeader>
                          <DialogTitle>Add Additional Payload</DialogTitle>
                        </DialogHeader>
                        <ManualInputPopUp
                          opened={isPayloadModalOpen}
                          close={() => setIsPayloadModalOpen(false)}
                          handleSaveAdditionalPayload={handleSaveAdditionalPayload}
                          t={t}
                          handleInputChange={(key: string, value: any) =>
                            handleInputChange(key, value, "additional_payload")
                          }
                          title="Add Additional Payload"
                          item="additional_payload"
                          inputValues={inputValues}
                          customFactors={dataByActivity}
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

                  {/* --- Evidence File Upload --- */}
                  {/* --- [CHANGED] Wrapped in FormField --- */}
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
                                      // --- [CHANGED] Update RHF value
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

                  {/* --- Actual / Estimate Data --- */}
                  {/* --- [CHANGED] Wrapped in FormField --- */}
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

                  {/* --- Submit Button --- */}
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