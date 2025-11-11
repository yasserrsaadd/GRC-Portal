'use client';

import { Spinner } from "@/components/ui/spinner";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Requests from "@/lib/api";
import { useEffect, useRef, useState, useCallback } from "react";
import { AiFillSetting, AiOutlineClockCircle } from "react-icons/ai";
import { BsDatabase } from "react-icons/bs";
import { GrDocumentDownload } from "react-icons/gr";
import ConfigureReport from "./ConfigureReport";
import DataStatus from "./DataStatus";
import Export from "./Export";
import History from "./History";

interface TabsViewProps {
  reportId?: string;
  newReportFramework?: string;
}

export default function TabsView({ reportId, newReportFramework }: TabsViewProps) {
  const [reportData, setReportData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [currentReportId, setCurrentReportId] = useState<string | undefined>(reportId);
  
  // استخدام useRef لتتبع حالة الإنشاء
  const creationStateRef = useRef({
    isCreating: false,
    createdReportId: null as string | null,
    lastFramework: null as string | null
  });

  const fetchOrCreateReport = useCallback(async () => {
    const state = creationStateRef.current;

    // إذا كنا ننشئ تقريراً بالفعل، لا تفعل شيئاً
    if (state.isCreating) {
      return;
    }

    try {
      setLoading(true);

      if (reportId) {
        // إذا كان هناك reportId، جلب التقرير الموجود
        if (reportId === currentReportId && reportData) {
          setLoading(false);
          return;
        }

        const data = await Requests.ISSB.getReportById(reportId);
        setReportData(data);
        setCurrentReportId(reportId);
        
        // إعادة تعيين حالة الإنشاء
        state.isCreating = false;
        state.createdReportId = null;
        state.lastFramework = null;
      } else if (newReportFramework) {
        // التحقق مما إذا كنا قد أنشأنا بالفعل تقريراً لهذا الإطار
        if (state.createdReportId && state.lastFramework === newReportFramework) {
          // استخدام التقرير الذي تم إنشاؤه مسبقاً
          setCurrentReportId(state.createdReportId);
          setLoading(false);
          return;
        }

        // تعيين حالة الإنشاء
        state.isCreating = true;
        state.lastFramework = newReportFramework;

        // إنشاء تقرير جديد
        const newReport = await Requests.ISSB.createReport({ framework: newReportFramework });
        setReportData(newReport);
        setCurrentReportId(newReport.id);
        
        // تحديث حالة الإنشاء
        state.createdReportId = newReport.id;
        state.isCreating = false;

        // تحديث الـ URL
        const params = new URLSearchParams(window.location.search);
        params.delete('report');
        params.set('previous-report', newReport.id);
        window.history.replaceState({}, '', `?${params.toString()}`);
      }
    } catch (error) {
      console.error('Error fetching/creating report:', error);
      state.isCreating = false; // إعادة تعيين في حالة الخطأ
    } finally {
      setLoading(false);
    }
  }, [reportId, newReportFramework, currentReportId, reportData]);

  useEffect(() => {
    fetchOrCreateReport();
  }, [fetchOrCreateReport]);

  if (loading) {
    return (
      <div className="flex items-center justify-center">
        <Spinner className="size-8" />
      </div>
    );
  }

  if (!reportData) {
    return <div className="text-center p-4">No report data found</div>;
  }

  return (
    <Tabs defaultValue="Data" className="w-full">
      <div className="border border-border-main p-2 px-4 rounded-md mb-4">
        <TabsList className="bg-background border-b border-border-main w-full h-auto p-0 flex justify-start rounded-none">
          <TabsTrigger
            value="Data"
            className="data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:text-primary data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none border-b-2 data-[state=active]:border-t-0 data-[state=active]:border-l-0 data-[state=active]:border-r-0 border-transparent px-4 py-3 text-gray-600 font-medium"
          >
            <BsDatabase className="inline-block mr-2" />
            Data Status
          </TabsTrigger>
          <TabsTrigger
            value="Configure Report"
            className="data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:text-primary data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none border-b-2 data-[state=active]:border-t-0 data-[state=active]:border-l-0 data-[state=active]:border-r-0 border-transparent px-4 py-3 text-gray-600 font-medium"
          >
            <AiFillSetting className="inline-block mr-2" />
            Configure Report
          </TabsTrigger>
          <TabsTrigger
            value="Export"
            className="data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:text-primary data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none border-b-2 data-[state=active]:border-t-0 data-[state=active]:border-l-0 data-[state=active]:border-r-0 border-transparent px-4 py-3 text-gray-600 font-medium"
          >
            <GrDocumentDownload className="inline-block mr-2" />
            Export
          </TabsTrigger>
          <TabsTrigger
            value="History"
            className="data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:text-primary data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none border-b-2 data-[state=active]:border-t-0 data-[state=active]:border-l-0 data-[state=active]:border-r-0 border-transparent px-4 py-3 text-gray-600 font-medium"
          >
            <AiOutlineClockCircle className="inline-block mr-2" />
            History
          </TabsTrigger>
        </TabsList>
      </div>
      <TabsContent value="Data">
        <DataStatus
          framework={reportData.framework}
          reportId={currentReportId}
          isNewReport={!!newReportFramework}
        />
      </TabsContent>
      <TabsContent value="Configure Report"><ConfigureReport /></TabsContent>
      <TabsContent value="Export"><Export /></TabsContent>
      <TabsContent value="History"><History /></TabsContent>
    </Tabs>
  )
}