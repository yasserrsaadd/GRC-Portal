import { useState, useEffect } from "react";
import { FiPlus } from "react-icons/fi";
import { FaRegTrashAlt } from "react-icons/fa";
import { FaRegCheckCircle } from "react-icons/fa";
import Quantitative from "@/data/Quantitative";
import Qualitative from "@/data/Qualitative";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import axios from "axios";
import { useAlertActions } from '@/context/alert-context';
import { PerformanceProps } from "@/lib/types";

// Type definitions for the component
type MetricData = {
  id?: string;
  metric: string;
  current: string;
  target: string;
  status: string;
  submitted: boolean;
};

type QuantitativePayload = {
  current_value?: number;
  target_value?: number;
};

type QualitativePayload = {
  current_value?: string;
  target_value?: string;
  status?: string;
};

type ApiResponse<T> = {
  topic: {
    quantitative_metrics?: Array<{
      id: string;
      metric_name: string;
      current_value: number;
      target_value: number;
      status: string;
    }>;
    qualitative_metrics?: Array<{
      id: string;
      metric_name: string;
      current_value: string;
      target_value: string;
      status: string;
    }>;
  };
};

const ISSB_API_URL = process.env.NEXT_PUBLIC_ISSB_URL;
const AUTH_TOKEN = process.env.NEXT_PUBLIC_TOKEN;

const Performance = ({
  topicId,
  quantitative_metrics,
  qualitative_metrics,
}: PerformanceProps) => {
  const { addAlert } = useAlertActions();
  // State for quantitative metrics
  const [quantitativeData, setQuantitativeData] = useState<MetricData[]>([]);

  // State for qualitative metrics
  const [qualitativeData, setQualitativeData] = useState<MetricData[]>([]);

  // Initialize quantitativeData from quantitative_metrics
  useEffect(() => {
    if (quantitative_metrics && quantitative_metrics.length > 0) {
      setQuantitativeData(
        quantitative_metrics.map((metric) => ({
          id: metric.id,
          metric: metric.metric_name,
          current: metric.current_value.toString(),
          target: metric.target_value.toString(),
          status: metric.status,
          submitted: true,
        }))
      );
    }
  }, [quantitative_metrics]);

  // Initialize qualitativeData from qualitative_metrics
  useEffect(() => {
    if (qualitative_metrics && qualitative_metrics.length > 0) {
      setQualitativeData(
        qualitative_metrics.map((metric) => ({
          id: metric.id,
          metric: metric.metric_name,
          current: metric.current_value,
          target: metric.target_value,
          status: metric.status,
          submitted: true,
        }))
      );
    }
  }, [qualitative_metrics]);

  // --- Quantitative Metric Handlers ---

  // Add a new row to quantitative table
  const addQuantitativeRow = () => {
    setQuantitativeData([
      ...quantitativeData,
      { metric: "", current: "", target: "", status: "", submitted: false },
    ]);
  };

  // Delete a row from quantitative table
  const deleteQuantitativeRow = async (index: number) => {
    const row = quantitativeData[index];
    if (row.id) {
      if (!AUTH_TOKEN) {
        addAlert({ type: 'error', title: 'Authorization Error', description: 'Authorization token is missing', duration: 3000 });
        return;
      }
      try {
        const response = await axios.delete(`${ISSB_API_URL}/api/v1/topics/${topicId}/quantitative_metrics/${row.id}`,
          { headers: { Authorization: `Bearer ${AUTH_TOKEN}` } }
        );
        if (response.status !== 200) {
          throw new Error(`Failed to delete quantitative metric: ${response.statusText}`);
        }
      } catch (error) {
        console.error("Error deleting quantitative metric:", error);
        const errorMessage = error instanceof Error ? error.message : 'Unknown error occurred';
        addAlert({ type: 'error', title: 'Deletion Error', description: `Failed to delete metric: ${errorMessage}`, duration: 3000 });
        return;
      }
    }
    setQuantitativeData(quantitativeData.filter((_, i) => i !== index));
  };

  // Update a field in quantitative table
  const updateQuantitativeRow = (index: number, field: keyof typeof quantitativeData[0], value: string) => {
    const updatedData = [...quantitativeData];
    (updatedData[index] as any)[field] = value;
    updatedData[index].submitted = false;
    setQuantitativeData(updatedData);
  };

  // Submit or update quantitative metric to API
  const submitQuantitativeMetric = async (index: number) => {
    const row = quantitativeData[index];
    if (!row.metric) {
      addAlert({ type: 'error', title: 'Validation Error', description: 'Please select a metric', duration: 3000 });
      return;
    }
    const currentValue = parseFloat(row.current);
    const targetValue = parseFloat(row.target);
    if (isNaN(currentValue) || isNaN(targetValue)) {
      addAlert({ type: 'error', title: 'Validation Error', description: 'Current and target values must be numbers', duration: 3000 });
      return;
    }
    if (!AUTH_TOKEN) {
      addAlert({ type: 'error', title: 'Authorization Error', description: 'Authorization token is missing', duration: 3000 });
      return;
    }
    try {
      let response;
      if (row.id) {
        const payload: QuantitativePayload = {};
        if (row.current !== "") payload.current_value = currentValue;
        if (row.target !== "") payload.target_value = targetValue;
        if (Object.keys(payload).length === 0) {
          addAlert({ type: 'error', title: 'Submission Error', description: 'No changes to submit', duration: 3000 });
          return;
        }
        response = await axios.patch(
          `${ISSB_API_URL}/api/v1/topics/${topicId}/quantitative_metrics/${row.id}`,
          payload,
          { headers: { Authorization: `Bearer ${AUTH_TOKEN}` } }
        );
      } else {
        response = await axios.post(
          `${ISSB_API_URL}/api/v1/topics/${topicId}/quantitative_metrics`,
          {
            metric_name: row.metric,
            current_value: currentValue,
            target_value: targetValue,
          },
          { headers: { Authorization: `Bearer ${AUTH_TOKEN}` } }
        );
      }

      // Axios response has parsed data in response.data
      const data: ApiResponse<any> = response.data;

      if (response.status !== 200) {
        throw new Error(`Failed to process quantitative metric: ${response.statusText}`);
      }

      // Update quantitativeData with the response
      if (data?.topic?.quantitative_metrics) {
        setQuantitativeData(
          data.topic.quantitative_metrics.map((metric: {
            id: string;
            metric_name: string;
            current_value: number;
            target_value: number;
            status: string;
          }) => ({
            id: metric.id,
            metric: metric.metric_name,
            current: metric.current_value.toString(),
            target: metric.target_value.toString(),
            status: metric.status,
            submitted: true,
          }))
        );
      } else {
        console.error("No quantitative metrics found in response:", data);
        addAlert({ type: 'error', title: 'Update Error', description: 'Failed to update table with response data', duration: 3000 });
      }
    } catch (error) {
      console.error("Error submitting/updating quantitative metric:", error);
      const errorMessage = error instanceof Error ? error.message : 'Unknown error occurred';
      addAlert({ type: 'error', title: 'Submission Error', description: `Failed to process metric: ${errorMessage}`, duration: 3000 });
    }
  };

  // --- Qualitative Metric Handlers ---

  // Add a new row to qualitative table
  const addQualitativeRow = () => {
    setQualitativeData([
      ...qualitativeData,
      { metric: "", current: "", target: "", status: "", submitted: false },
    ]);
  };

  // Delete a row from qualitative table
  const deleteQualitativeRow = async (index: number) => {
    const row = qualitativeData[index];
    if (row.id) {
      if (!AUTH_TOKEN) {
        addAlert({ type: 'error', title: 'Authorization Error', description: 'Authorization token is missing', duration: 3000 });
        return;
      }
      try {
        const response = await axios.delete(`${ISSB_API_URL}/api/v1/topics/${topicId}/qualitative-metrics/${row.id}`, {
          headers: { Authorization: `Bearer ${AUTH_TOKEN}` }
        });
        if (response.status !== 200) {
          throw new Error(`Failed to delete qualitative metric: ${response.statusText}`);
        }
      } catch (error) {
        console.error("Error deleting qualitative metric:", error);
        const errorMessage = error instanceof Error ? error.message : 'Unknown error occurred';
        addAlert({ type: 'error', title: 'Deletion Error', description: `Failed to delete metric: ${errorMessage}`, duration: 3000 });
        return;
      }
    }
    setQualitativeData(qualitativeData.filter((_, i) => i !== index));
  };

  // Update a field in qualitative table
  const updateQualitativeRow = (index: number, field: keyof typeof qualitativeData[0], value: string) => {
    const updatedData = [...qualitativeData];
    (updatedData[index] as any)[field] = value;
    updatedData[index].submitted = false;
    setQualitativeData(updatedData);
  };

  // Submit or update qualitative metric to API
  const submitQualitativeMetric = async (index: number) => {
    const row = qualitativeData[index];
    if (!row.metric || row.current === "" || row.target === "" || !row.status) {
      addAlert({ type: 'error', title: 'Submission Error', description: 'Please select all fields (metric, current, target, status)', duration: 3000 });
      return;
    }
    if (!AUTH_TOKEN) {
      addAlert({ type: 'error', title: 'Authorization Error', description: 'Authorization token is missing', duration: 3000 });
      return;
    }
    try {
      let response;
      if (row.id) {
        const payload: QualitativePayload = {};
        if (row.current !== "") payload.current_value = row.current;
        if (row.target !== "") payload.target_value = row.target;
        if (row.status) payload.status = row.status;
        if (Object.keys(payload).length === 0) {
          addAlert({ type: 'error', title: 'Submission Error', description: 'No changes to submit', duration: 3000 });
          return;
        }
        response = await axios.patch(
          `${ISSB_API_URL}/api/v1/topics/${topicId}/qualitative-metrics/${row.id}`,
          payload,
          { headers: { Authorization: `Bearer ${AUTH_TOKEN}` } }
        );
      } else {
        response = await axios.post(
          `${ISSB_API_URL}/api/v1/topics/${topicId}/qualitative-metrics`,
          {
            metric_name: row.metric,
            current_value: row.current,
            target_value: row.target,
            status: row.status,
          },
          { headers: { Authorization: `Bearer ${AUTH_TOKEN}` } }
        );
      }

      // Axios response has parsed data in response.data
      const data: ApiResponse<any> = response.data;

      if (response.status !== 200) {
        throw new Error(`Failed to process qualitative metric: ${response.statusText}`);
      }

      // Update qualitativeData with the response
      if (data?.topic?.qualitative_metrics) {
        setQualitativeData(
          data.topic.qualitative_metrics.map((metric: {
            id: string;
            metric_name: string;
            current_value: string;
            target_value: string;
            status: string;
          }) => ({
            id: metric.id,
            metric: metric.metric_name,
            current: metric.current_value,
            target: metric.target_value,
            status: metric.status,
            submitted: true,
          }))
        );
      } else {
        console.error("No qualitative metrics found in response:", data);
        addAlert({ type: 'error', title: 'Update Error', description: 'Failed to update table with response data', duration: 3000 });
      }
    } catch (error) {
      console.error("Error submitting/updating qualitative metric:", error);
      const errorMessage = error instanceof Error ? error.message : 'Unknown error occurred';
      addAlert({ type: 'error', title: 'Submission Error', description: `Failed to process metric: ${errorMessage}`, duration: 3000 });
    }
  };

  // Get measurement values for a given metric
  const getMeasurementValues = (metric: string) => {
    const item = Qualitative.find((q) => q.name === metric);
    return item ? item.measurement_values : [];
  };

  // Convert measurement values to Select-compatible format
  const formatSelectData = (values: any[]) => {
    return values.map((value) => ({
      value: value.toString(),
      label: value.toString(),
      original: value,
    }));
  };

  return (
    <div className="mt-4">
      <h2 className="font-bold mb-2">Performance Tracking</h2>
      {/* Quantitative Metric Table */}
      <div className="mb-6 w-full justify-center items-center">
        <div className="overflow-x-auto">
          <Table className="min-w-[1300px] w-full border-collapse border border-border">
            <TableHeader>
              <TableRow className="border-b border-border bg-muted/50">
                <TableHead style={{ width: "24%" }} className="border-r border-border p-3 text-left font-medium">
                  Quantitative Metric
                </TableHead>
                <TableHead style={{ width: "23%" }} className="border-r border-border p-3 text-left font-medium">Current</TableHead>
                <TableHead style={{ width: "23%" }} className="border-r border-border p-3 text-left font-medium">Target</TableHead>
                <TableHead style={{ width: "15%" }} className="border-r border-border p-3 text-left font-medium">Status</TableHead>
                <TableHead style={{ width: "15%" }} className="p-3 text-left font-medium">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {quantitativeData.map((row, index) => (
                <TableRow key={row.id || index} className="border-b border-border hover:bg-muted/50">
                  <TableCell className="border-r border-border p-3">
                    <Select
                      value={row.metric}
                      onValueChange={(value) =>
                        updateQuantitativeRow(index, "metric", value)
                      }
                    >
                      <SelectTrigger className="w-full">
                        <SelectValue placeholder="Select a metric" />
                      </SelectTrigger>
                      <SelectContent className="bg-[#ffffff] dark:bg-[#1e1e1e]">
                        {Quantitative.map((item) => (
                          <SelectItem key={item.name} value={item.name}>
                            {item.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </TableCell>
                  <TableCell className="border-r border-border p-3">
                    <div className="flex gap-2 items-center">
                      <Input
                        value={row.current}
                        onChange={(event) =>
                          updateQuantitativeRow(
                            index,
                            "current",
                            event.target.value
                          )
                        }
                        placeholder="Enter current value"
                        className="w-full"
                      />
                      <p className="text-sm text-muted-foreground">
                        {Quantitative.find((item) => item.name === row.metric)
                          ?.unit ||
                          quantitative_metrics?.find(
                            (m) => m.metric_name === row.metric
                          )?.metric_unit ||
                          ""}
                      </p>
                    </div>
                  </TableCell>
                  <TableCell className="border-r border-border p-3">
                    <div className="flex gap-2 items-center">
                      <Input
                        value={row.target}
                        onChange={(event) =>
                          updateQuantitativeRow(
                            index,
                            "target",
                            event.target.value
                          )
                        }
                        placeholder="Enter target value"
                        className="w-full"
                      />
                      <p className="text-sm text-muted-foreground">
                        {Quantitative.find((item) => item.name === row.metric)
                          ?.unit ||
                          quantitative_metrics?.find(
                            (m) => m.metric_name === row.metric
                          )?.metric_unit ||
                          ""}
                      </p>
                    </div>
                  </TableCell>
                  <TableCell className="border-r border-border p-3">
                    {row.status && (
                      <Badge
                        className={`ml-2 ${row.status === "On Track"
                          ? "bg-[#40C057] text-white border-0 rounded-full px-3"
                          : row.status === "Need Attention"
                            ? "bg-[#FD7E14] text-white border-0 rounded-full px-3"
                            : "bg-[#FA5252] text-white border-0 rounded-full px-3"
                          }`}
                      >
                        {row.status}
                      </Badge>
                    )}
                  </TableCell>
                  <TableCell className="p-3">
                    <div className="flex justify-center items-center gap-2">
                      <Button
                        onClick={() => submitQuantitativeMetric(index)}
                        className={row.submitted ? "bg-[#00C0A9] hover:bg-[#00AD98] text-white" : "text-white bg-[#07838F] hover:bg-[#067681]"}
                      >
                        {row.submitted && <FaRegCheckCircle className="mr-1 h-3 w-3" />}
                        {row.submitted ? "Submitted" : "Submit"}
                      </Button>
                      <Button
                        onClick={() => deleteQuantitativeRow(index)}
                        className="text-[#fa5252] hover:bg-[#F2DFE1]"
                      >
                        <FaRegTrashAlt className="h-3 w-3" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
        <Button
          onClick={addQuantitativeRow}
          className="mt-2 w-full bg-[#07838f1a] hover:bg-[#07838f1f] text-[#07838F] font-semibold"
        >
          <FiPlus className="mr-2 h-4 w-4" />
          Add a new row
        </Button>
      </div>

      {/* Qualitative Metric Table */}
      <div>
        <div className="overflow-x-auto">
          <Table className="min-w-[1300px] w-full border-collapse border border-border">
            <TableHeader>
              <TableRow className="border-b border-border bg-muted/50">
                <TableHead style={{ width: "24%" }} className="border-r border-border p-3 text-left font-medium">Qualitative Metric</TableHead>
                <TableHead style={{ width: "23%" }} className="border-r border-border p-3 text-left font-medium">Current</TableHead>
                <TableHead style={{ width: "23%" }} className="border-r border-border p-3 text-left font-medium">Target</TableHead>
                <TableHead style={{ width: "15%" }} className="border-r border-border p-3 text-left font-medium">Status</TableHead>
                <TableHead style={{ width: "15%" }} className="p-3 text-left font-medium">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {qualitativeData.map((row, index) => (
                <TableRow key={row.id || index} className="border-b border-border hover:bg-muted/50">
                  <TableCell className="border-r border-border p-3">
                    <Select
                      value={row.metric}
                      onValueChange={(value) =>
                        updateQualitativeRow(index, "metric", value)
                      }
                    >
                      <SelectTrigger className="w-full">
                        <SelectValue placeholder="Select a metric" />
                      </SelectTrigger>
                      <SelectContent className="bg-[#ffffff] dark:bg-[#1e1e1e]">
                        {Qualitative.map((item) => (
                          <SelectItem key={item.name} value={item.name}>
                            {item.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </TableCell>
                  <TableCell className="border-r border-border p-3">
                    <Select
                      value={row.current?.toString()}
                      onValueChange={(value) => {
                        const selected = formatSelectData(
                          getMeasurementValues(row.metric)
                        ).find((item) => item.value === value);
                        updateQualitativeRow(
                          index,
                          "current",
                          selected?.original ?? value
                        );
                      }}
                      disabled={!row.metric}
                    >
                      <SelectTrigger className="w-full">
                        <SelectValue placeholder="Select current value" />
                      </SelectTrigger>
                      <SelectContent className="bg-[#ffffff] dark:bg-[#1e1e1e]">
                        {formatSelectData(getMeasurementValues(row.metric)).map((item) => (
                          <SelectItem key={item.value} value={item.value}>
                            {item.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </TableCell>
                  <TableCell className="border-r border-border p-3">
                    <Select
                      value={row.target?.toString()}
                      onValueChange={(value) => {
                        const selected = formatSelectData(
                          getMeasurementValues(row.metric)
                        ).find((item) => item.value === value);
                        updateQualitativeRow(
                          index,
                          "target",
                          selected?.original ?? value
                        );
                      }}
                      disabled={!row.metric}
                    >
                      <SelectTrigger className="w-full">
                        <SelectValue placeholder="Select target value" />
                      </SelectTrigger>
                      <SelectContent className="bg-[#ffffff] dark:bg-[#1e1e1e]">
                        {formatSelectData(getMeasurementValues(row.metric)).map((item) => (
                          <SelectItem key={item.value} value={item.value}>
                            {item.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </TableCell>
                  <TableCell className="border-r border-border p-3">
                    {row.status ? (
                      <div className="space-y-2">
                        <Select
                          value={row.status}
                          onValueChange={(value) =>
                            updateQualitativeRow(index, "status", value)
                          }
                        >
                          <SelectTrigger className="w-full">
                            <SelectValue placeholder="Select status" />
                          </SelectTrigger>
                          <SelectContent className="bg-[#ffffff] dark:bg-[#1e1e1e]">
                            <SelectItem value="On Track">
                              <Badge className="bg-[#40C057] text-white border-0 rounded-full px-3">On Track</Badge>
                            </SelectItem>
                            <SelectItem value="Need Attention">
                              <Badge className="bg-[#FD7E14] text-white border-0 rounded-full px-3">Need Attention</Badge>
                            </SelectItem>
                            <SelectItem value="At Risk">
                              <Badge className="bg-[#FA5252] text-white border-0 rounded-full px-3">At Risk</Badge>
                            </SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    ) : (
                      <Select
                        value={row.status}
                        onValueChange={(value) =>
                          updateQualitativeRow(index, "status", value)
                        }
                      >
                        <SelectTrigger className="w-full">
                          <SelectValue placeholder="Select status" />
                        </SelectTrigger>
                        <SelectContent className="bg-[#ffffff] dark:bg-[#1e1e1e]">
                          <SelectItem value="On Track">
                            <Badge className="bg-[#40C057] text-white border-0 rounded-full px-3">On Track</Badge>
                          </SelectItem>
                          <SelectItem value="Need Attention">
                            <Badge className="bg-[#FD7E14] text-white border-0 rounded-full px-3">Need Attention</Badge>
                          </SelectItem>
                          <SelectItem value="At Risk">
                            <Badge className="bg-[#FA5252] text-white border-0 rounded-full px-3">At Risk</Badge>
                          </SelectItem>
                        </SelectContent>
                      </Select>
                    )}
                  </TableCell>
                  <TableCell className="p-3">
                    <div className="flex justify-center items-center gap-2">
                      <Button
                        onClick={() => submitQualitativeMetric(index)}
                        className={row.submitted ? "bg-[#00C0A9] hover:bg-[#00AD98] text-white" : "text-white bg-[#07838F] hover:bg-[#067681]"}
                      >
                        {row.submitted && <FaRegCheckCircle className="mr-1 h-3 w-3" />}
                        {row.submitted ? "Submitted" : "Submit"}
                      </Button>
                      <Button
                        onClick={() => deleteQualitativeRow(index)}
                        className="text-[#fa5252] hover:bg-[#F2DFE1]"
                      >
                        <FaRegTrashAlt className="h-3 w-3" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
        <Button
          onClick={addQualitativeRow}
          className="mt-2 w-full bg-[#07838f1a] hover:bg-[#07838f1f] text-[#07838F] font-semibold"
        >
          <FiPlus className="mr-2 h-4 w-4" />
          Add a new row
        </Button>
      </div>
    </div>
  );
};

export default Performance;