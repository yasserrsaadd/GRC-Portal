"use client"

import axios from "axios";
import _ from "lodash";
import { useRouter } from "next/navigation";
import {
    createContext,
    useCallback,
    useContext,
    useEffect,
    useMemo,
    useState,
} from "react";
import { toast } from "sonner";

const DoubleMaterialityContext = createContext();

const DoubleMaterialityProvider = ({ children }) => {
  const PriorityLevels = { 1: "Low", 2: "Medium", 3: "High", 4: "Top" };
  const ReadinessLevel = {
    1: "Not Started",
    2: "Initial Planning",
    3: "In Development",
    4: "Partially Implemented",
    5: "Fully Implemented",
    6: "Not Applicable",
  };

  const readinessColorMap = {
    "Not Started": {
      bg: "var(--danger-muted)",
      border: "var(--danger)",
      text: "var(--danger)",
    },
    "Not Applicable": {
      bg: "var(--bg-4)",
      border: "var(--border-strong)",
      text: "var(--text-muted)",
    },
    "Initial Planning": {
      bg: "var(--secondary-muted)",
      border: "var(--secondary)",
      text: "var(--secondary)",
    },
    "In Development": {
      bg: "var(--warning-muted)",
      border: "var(--warning)",
      text: "var(--warning)",
    },
    "Partially Implemented": {
      bg: "var(--info-muted)",
      border: "var(--info)",
      text: "var(--info)",
    },
    "Fully Implemented": {
      bg: "var(--success-muted)",
      border: "var(--success)",
      text: "var(--success)",
    },
  };

  const prioritySelectColorMap = {
    Top: {
      bg: "var(--danger-muted)",
      border: "",
      text: "var(--danger)",
    },
    High: {
      bg: "var(--warning-muted)",
      border: "var(--warning-muted)",
      text: "var(--warning)",
    },
    Medium: {
      bg: "var(--warning-muted)",
      border: "var(--primary)",
      text: "var(--warning)",
    },
    Low: {
      bg: "var(--success-muted)",
      border: "var(--success)",
      text: "var(--success)",
    },
  };
  const router = useRouter();
  const [selectScope, setSelectScope] = useState();
  const [postLoading, setPostLoading] = useState(false);
  const [reportLoading, setReportLoading] = useState(false);
  // const [DynamicDataLoading, setDynamicDataLoading] = useState(false);
  const [GetDynamicData, setDynamicData] = useState();
  const [RequestBody, setRequestBody] = useState([]);
  const [DMAData, setDMAData] = useState([]);
  const [SingleMTData, setSingleMTData] = useState([]);
  const [propertyLevelMap, setPropertyLevelMap] = useState([]);
  const [lineData, setLineData] = useState([]);

  const headers = {
    assessmentName: "Double Materiality",
    toolName: "Double Materiality Assessment",
    Authorization: `Bearer ${process.env.NEXT_PUBLIC_TOKEN}`,
  };
  const getAssessmentData = async () => {
    try {
      const { data } = await axios.get(`${process.env.NEXT_PUBLIC_S1_URL}/get_assessment_data`, {
        headers,
      });
      setSelectScope(data["Double Materiality Preparedness"]);
    } catch (error) {
      if (error.response.data.Message === "Company assessment not found") {
        router.push("/select-assessment");
      }
      if (error.response.data.Message === "There is no active assessment") {
        router.push("/doubleMateriality/Reporting");
        toast.error(error.response.data.Message);
      }
    }
  };
  const postAssessmentData = async (value) => {
    setPostLoading(true);
    try {
      setPostLoading(true);
      const { data } = await axios.post(`${process.env.NEXT_PUBLIC_S1_URL}/post_scope`, value, {
        headers,
      });
      setPostLoading(false);
      getAssessmentData();
      toast.success(data.Message);
    } catch (error) {
      setPostLoading(false);
      console.error(error);
    }
  };

  useEffect(() => {
    getAssessmentData();
    getAdditionalAssessmentData();
  }, []);
  const getReport = async () => {
    setReportLoading(true);
    try {
      setReportLoading(true);
      const { data } = await axios.post(`${process.env.NEXT_PUBLIC_S1_URL}/get_report`, {
        headers: {
          assessmentType: "Double Materiality",
          toolName: "Double Materiality Assessment",
          Authorization: `Bearer ${process.env.NEXT_PUBLIC_TOKEN}`,
        },
      });
      setReportLoading(false);
      router.push("/doubleMateriality/Reporting");
    } catch (error) {
      setReportLoading(false);
      console.error(error);
    }
  };
  const getDynamicData = async () => {
    try {
      const { data: dynamic } = await axios.get(`${process.env.NEXT_PUBLIC_S1_URL}/dynamic_data`, {
        headers: {
          assessmentType: "Double Materiality",
          toolName: "Double Materiality Assessment",
          Authorization: `Bearer ${process.env.NEXT_PUBLIC_TOKEN}`,
        },
      });
      await axios.get(`${process.env.NEXT_PUBLIC_S1_URL}/dashboard`, {
        headers: {
          assessmentType: "Double Materiality",
          Authorization: `Bearer ${process.env.NEXT_PUBLIC_TOKEN}`,
        },
      })
        .then((response) => response.data.all_assessment_summaries)
        .then((assessmentData) => {
          const data = assessmentData.map((item) => {
            const name = item?.name?.split(" ").slice(0, -1).join(" ");
            const Day = name?.split(" ")[0];
            const Month = name?.split(" ")[1].slice(0, 3);
            return {
              Month: item?.total_score,
              date: `${Day} ${Month}`,
            };
          });

          setLineData(data);
        });
      setDynamicData(dynamic);
    } catch (error) {
      console.error(error);
    }
  };

  const getAdditionalAssessmentData = async () => {
    try {
      const assessmentData = await axios.get(`${process.env.NEXT_PUBLIC_S1_URL}/get_additional_assessment_data`, {
        headers,
      });
      setRequestBody(assessmentData.data["Double Materiality Assessment"]);
      setPropertyLevelMap(assessmentData.data["Priority levels"]);
      setDMAData(
        assessmentData.data["Double Materiality Assessment"].scope.double.topics
      );
      setSingleMTData(
        assessmentData.data["Double Materiality Assessment"].scope.single.topics
      );
    } catch (error) {
      setRequestBody([]);
      setPropertyLevelMap([]);
      setDMAData([]);
      console.error(error);
    }
  };

  const postAdditionalAssessmentData = useMemo(
    () =>
      _.debounce((updatedData) => {
        axios.post(`${process.env.NEXT_PUBLIC_S1_URL}/post_additional_scope`, { ...updatedData }, { headers })
          .then((res) => {
            toast.success(res.data.Message);
            getAdditionalAssessmentData();
          })
          .catch((error) => {
            console.error(error);
            toast.error("Error in submitting");
          });
      }, 1000),
    []
  );

  const handleScoreInputChange = useCallback(
    (id, field, value, scope) => {
      if (scope == "single") {
        const updatedData = SingleMTData.map((item) =>
          item.id == id ? { ...item, [field]: Number(value) } : item
        );
        setSingleMTData(updatedData);
      } else {
        const updatedData = DMAData.map((item) =>
          item.id == id ? { ...item, [field]: Number(value) } : item
        );
        setDMAData(updatedData);
      }
    },
    [DMAData, SingleMTData]
  );

  const handleComments = (id, field, value, scope) => {
    if (scope == "single") {
      const updatedData = SingleMTData.map((item) =>
        item.id == id ? { ...item, [field]: value } : item
      );
      setSingleMTData(updatedData);
    } else {
      const updatedData = DMAData.map((item) =>
        item.id == id ? { ...item, [field]: value } : item
      );
      setDMAData(updatedData);
    }
  };

  const handleSelect = (id, field, value, scope) => {
    if (scope == "double") {
      const updatedData = DMAData.map((item) =>
        item.id == id ? { ...item, [field]: value } : item
      );
      setDMAData(updatedData);
    } else {
      const updatedData = SingleMTData.map((item) =>
        item.id == id ? { ...item, [field]: value } : item
      );
      setSingleMTData(updatedData);
    }
  };

  // materiality type == double or single
  const handleSubmitChanges = async (scopeName) => {
    const headers = {
      assessmentName: "Double Materiality",
      toolName: "Double Materiality Assessment",
      scopeName: scopeName,
      Authorization: `Bearer ${process.env.NEXT_PUBLIC_TOKEN}`,
    };

    setPostLoading(true);

    const res = await axios.post(`${process.env.NEXT_PUBLIC_S1_URL}/post_additional_scope`, { topics: scopeName == "double" ? DMAData : SingleMTData }, { headers });
    setPostLoading(false);
    toast.success(res.data.Message);
    getAdditionalAssessmentData();
  };

  return (
    <DoubleMaterialityContext.Provider
      value={{
        selectScope,
        DMAData,
        SingleMTData,
        handleScoreInputChange,
        propertyLevelMap,
        PriorityLevels,
        ReadinessLevel,
        readinessColorMap,
        prioritySelectColorMap,
        postAssessmentData,
        postLoading,
        getReport,
        reportLoading,
        getAssessmentData,
        getDynamicData,
        GetDynamicData,
        lineData,
        handleSubmitChanges,
        handleSelect,
        handleComments,
      }}
    >
      {children}
    </DoubleMaterialityContext.Provider>
  );
};

export const useDoubleMateriality = () => useContext(DoubleMaterialityContext);

export default DoubleMaterialityProvider;
