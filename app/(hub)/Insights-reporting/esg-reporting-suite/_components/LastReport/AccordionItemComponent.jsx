import {
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import Cookies from 'js-cookie';
import { useEffect, useRef } from "react";
import {
  IoIosCheckmarkCircle,
  IoIosCheckmarkCircleOutline,
} from "react-icons/io";
import io from "socket.io-client";
import Comments from "../MultiStepForm/Comments";
import Details from "../MultiStepForm/Details";
import Evidence from "../MultiStepForm/Evidence";
import Framework from "../MultiStepForm/Framework";
import Performance from "../MultiStepForm/Performance";
import QualityAssurance from "../MultiStepForm/QualityAssurance";
import { TextAreaGroup } from "../MultiStepForm/TextAreaGroup";

const ISSB_API_URL = process.env.NEXT_PUBLIC_ISSB_URL;

export function AccordionItemComponent({
  value,
  title,
  subtitle,
  questions,
  titleID,
  setSections,
  visibility = {
    details: true,
    evidence: true,
    framework: true,
    remarks: true,
    performance: true,
    qualityAssurance: true,
  },
  detailsData,
  topicId,
  topicReviewers,
  topicDueDate,
  double_materiality_uid,
  topicComments,
  quantitative_metrics,
  qualitative_metrics,
  quality_assurance,
  framework_requirements,
  xbrl_tags,
  previousReportid,
  evidences,
}) {
  const isComplete = questions.every((disclosure) => disclosure.disclosure_text?.trim());
  const socketRef = useRef(null);
  const socketReadyRef = useRef(false);


  // Set up Socket.IO
  useEffect(() => {
    const AUTH_TOKEN = Cookies.get('accessToken');

    if (!AUTH_TOKEN) {
      return;
    }

    const initialize = async () => {
      socketRef.current = io(
        ISSB_API_URL,
        {
          path: "/socket.io/",
          reconnection: true,
          reconnectionAttempts: Infinity,
          randomizationFactor: 0.5,
          auth: { token: `Bearer ${AUTH_TOKEN}` },
          withCredentials: true,
          extraHeaders: { Authorization: `Bearer ${AUTH_TOKEN}` },
        }
      );

      socketRef.current.on("connect", () => {
        socketReadyRef.current = true;
        console.log('[Socket.IO] Connected and ready');
      });

      socketRef.current.on("connect_error", (error) => {
        console.error("[Socket.IO] Connection error:", error.message);
        socketReadyRef.current = false;
      });

      socketRef.current.on("disconnect", (reason) => {
        console.log("[Socket.IO] Disconnected from server:", reason);
        socketReadyRef.current = false;
      });
    };

    initialize();

    // Don't disconnect socket on unmount - keep it alive
    return () => {
      // Socket persists across accordion open/close
    };
  }, []);

  return (
    <AccordionItem value={value} className="border-0">
      <AccordionTrigger className="font-semibold bg-active-tabs p-2 mb-2 cursor-pointer hover:no-underline">
        <span className="w-full flex gap-2 items-center">
          {isComplete ? (
            <IoIosCheckmarkCircle className="inline text-primary" />
          ) : (
            <IoIosCheckmarkCircleOutline className="inline text-[#07838FCC] dark:text-[#E6F2F4]" />
          )}
          {titleID} {title}
        </span>
      </AccordionTrigger>
      <AccordionContent>
        {subtitle && <p className="text-[#494949] dark:text-white font-semibold">{subtitle}</p>}
        <div className="gap-4 flex flex-col text-[#272727]">
          {questions.map((question) => (
            <TextAreaGroup
              socketRef={socketRef}
              socketReadyRef={socketReadyRef}
              key={question.id}
              id={question.id}
              label={question.requirement_text}
              question={question}
              value={question.disclosure_text || ""}
              setSections={setSections}
              previousReportid={previousReportid}
            />
          ))}
        </div>

        {visibility.details && (
          <Details
            topicId={topicId}
            topicReviewers={topicReviewers}
            detailsData={detailsData}
            topicDueDate={topicDueDate}
            double_materiality_uid={double_materiality_uid}
            xbrl_tags={xbrl_tags}
          />
        )}

        {visibility.remarks && (
          <Comments topicId={topicId} topicCommentsAttr={topicComments} />
        )}

        {visibility.evidence && (
          <Evidence
            topicId={topicId}
            evidences={evidences}
          />
        )}

        {visibility.performance && (
          <Performance
            topicId={topicId}
            quantitative_metrics={quantitative_metrics}
            qualitative_metrics={qualitative_metrics}
          />
        )}

        {visibility.qualityAssurance && (
          <QualityAssurance
            topicId={topicId}
            quality_assurance={quality_assurance}
          />
        )}

        {visibility.framework && (
          <Framework framework_requirements={framework_requirements} />
        )}
      </AccordionContent>
    </AccordionItem>
  );
}
