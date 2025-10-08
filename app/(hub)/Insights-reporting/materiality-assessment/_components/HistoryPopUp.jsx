import axios from "axios";
import { useEffect, useState } from "react";
import { FiDownload } from "react-icons/fi";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Spinner } from "@/components/ui/spinner";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import Share from "./Share";
import ViewPDF from "./ViewPDF";

function HistoryPopUp({ open, onOpenChange, assessmentType, children }) {
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState();
  const getAssessmentHistory = async () => {
    try {
      setLoading(true);
      const { data } = await axios.get(`${process.env.NEXT_PUBLIC_S1_URL}/get_assessment_history`, {
        headers: {
          assessmentName: assessmentType,
          Authorization: `Bearer ${process.env.NEXT_PUBLIC_TOKEN}`,
        },
      });
      setData(data?.all_assessment_summaries);
      setLoading(false);
    } catch (error) {
      setLoading(false);
      console.log(error);
    }
  };
  useEffect(() => {
    getAssessmentHistory();
  }, [assessmentType]);
  const rows = data?.map((item, idx) => (
    <TableRow key={`${idx + 1}-${idx}`}>
      <TableCell className="text-center">
        <p>{item.name}</p>
      </TableCell>
      <TableCell className="text-center">
        <p>
          {assessmentType === "GreenSight AI"
            ? item.assessment_score?.score_percentage
            : assessmentType === "SDG Assessment"
              ? item.assessment_score?.alignment_assessment.average_score
              : assessmentType === "ESG Due Diligence"
                ? item.assessment_score?.overall_score
                : item.assessment_score?.average_score}
        </p>
      </TableCell>
      {assessmentType === "SDG Assessment" && (
        <TableCell className="text-center">
          <p>{item.assessment_score?.alignment_assessment.coverage_score}</p>
        </TableCell>
      )}
      <TableCell className="text-center">
        <p>
          {assessmentType === "GreenSight AI"
            ? item.assessment_score?.level
            : assessmentType === "SDG Assessment"
              ? item.assessment_score?.impact_measurement.overall_weighted_impact
              : assessmentType === "ESG Due Diligence"
                ? item.assessment_score?.overall_coverage
                : item.assessment_score?.coverage_score}
        </p>
      </TableCell>
      {assessmentType === "SDG Assessment" && (
        <TableCell className="text-center">
          <p>
            {item.assessment_score?.impact_measurement.overall_progress ||
              item.assessment_score?.impact_measurement}
          </p>
        </TableCell>
      )}
      {assessmentType === "ESG Due Diligence" && (
        <TableCell className="text-center">
          <p>{item.assessment_score?.assessment_level}</p>
        </TableCell>
      )}
      {assessmentType === "ESG Due Diligence" && (
        <TableCell className="text-center">
          <p>{item.assessment_score?.risk_category}</p>
        </TableCell>
      )}
      <TableCell className="mx-auto">
        <div className="flex justify-center items-center h-12 mx-auto">
          <ViewPDF
            btnStyle={
              item?.report_url
                ? "border-[1px] flex items-center px-2 justify-between h-[40px] text-[17px] font-bold rounded-lg text-secondary-300 border-secondary-300 bg-white hover:text-white hover:bg-secondary-300"
                : "border-[1px] flex items-center px-2 justify-between h-[40px] text-[17px] font-bold rounded-lg text-white border-[#D1D5DB] bg-[#D1D5DB] hover:text-white hover:bg-[#D1D5DB] cursor-not-allowed"
            }
            pdfUrl={item?.report_url}
            text={"View Report"}
            disabled={!item?.report_url && true}
          />
        </div>
      </TableCell>
      <TableCell className="mx-auto">
        <div className="flex justify-center items-center">
          <Share
            link={item?.report_url}
            btnStyle={
              item?.report_url
                ? "border-[1px] flex items-center px-2 justify-between h-[40px] text-[17px] font-bold rounded-lg text-secondary-300 border-secondary-300 bg-white hover:text-white hover:bg-secondary-300"
                : "border-[1px] flex items-center px-2 justify-between h-[40px] text-[17px] font-bold rounded-lg text-white border-[#D1D5DB] bg-[#D1D5DB] hover:text-white hover:bg-[#D1D5DB] cursor-not-allowed"
            }
            disabled={!item?.report_url && true}
          />
        </div>
      </TableCell>
      <TableCell className="mx-auto">
        <div className="flex justify-center items-center">
          <a
            href={item?.report_url}
            download
            className={
              item?.report_url
                ? "border-[1px] flex items-center px-4 justify-between h-[40px] text-sm font-bold rounded-lg text-white bg-[#00C0A9] ease-out duration-200 hover:translate-y-2 hover:bg-[#07838F] no-underline"
                : "border-[1px] flex items-center px-2 justify-between h-[40px] text-[17px] font-bold rounded-lg text-white border-[#D1D5DB] bg-[#D1D5DB] hover:text-white hover:bg-[#D1D5DB] cursor-not-allowed pointer-events-none"
            }
          >
            Download Report
            <span>
              <FiDownload className="text-lg ms-1" />
            </span>
          </a>
        </div>
      </TableCell>
    </TableRow>
  ));
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogTrigger asChild>
        {children}
      </DialogTrigger>
      <DialogContent className="!max-w-none !w-[90vw] !h-[90vh] !max-h-none bg-white dark:bg-[#2d2d2d] p-5 m-0">
        <DialogHeader>
          <DialogTitle className="dark:text-white text-black">
            {assessmentType}
          </DialogTitle>
          <DialogDescription>
            Assessment history and reports for {assessmentType}
          </DialogDescription>
        </DialogHeader>
        {loading ? (
          <div className="flex justify-center items-center h-64">
            <Spinner />
          </div>
        ) : (
          <ScrollArea className="h-[70vh] w-full">
            <Table className="p-2 my-1 bg-white rounded-xl">
              <TableHeader className="border-b-2 border pb-6 text-secondary-500 font-bold text-base text-center">
                <TableRow>
                  <TableHead className="text-center">Date</TableHead>
                  <TableHead
                    className="text-center"
                    colSpan={assessmentType === "SDG Assessment" ? 2 : 1}
                  >
                    {assessmentType === "GreenSight AI"
                      ? "Score Percentage"
                      : assessmentType === "SDG Assessment"
                        ? "Alignment Assessment"
                        : "Average Score"}
                  </TableHead>
                  <TableHead
                    className="text-center"
                    colSpan={assessmentType === "SDG Assessment" ? 2 : 1}
                  >
                    {assessmentType === "GreenSight AI"
                      ? "Level"
                      : assessmentType === "SDG Assessment"
                        ? "Impact Measurement"
                        : "Coverage Score"}
                  </TableHead>

                  {assessmentType === "ESG Due Diligence" && (
                    <TableHead className="text-center">
                      Assessment Level
                    </TableHead>
                  )}
                  {assessmentType === "ESG Due Diligence" && (
                    <TableHead className="text-center">Risk Category</TableHead>
                  )}
                  <TableHead className="text-center">View report</TableHead>
                  <TableHead className="text-center">Share</TableHead>
                  <TableHead className="text-center">Download report</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>{rows}</TableBody>
            </Table>
          </ScrollArea>
        )}
      </DialogContent>
    </Dialog>
  );
}

export default HistoryPopUp;
