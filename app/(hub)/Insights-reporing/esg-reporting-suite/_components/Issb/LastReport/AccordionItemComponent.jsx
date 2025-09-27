import { useMemo, useRef, useEffect } from "react";
import {
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import {
  IoIosCheckmarkCircle,
  IoIosCheckmarkCircleOutline,
} from "react-icons/io";
import { TextAreaGroup } from "../../MultiStepForm/TextAreaGroup";
// import Performance from "../../MultiStepForm/Performance";
import Framework from "../../MultiStepForm/Framework";
import Comments from "../../MultiStepForm/Comments";
// import Evidence from "../../MultiStepForm/Evidence";
import Details from "../../MultiStepForm/Details";
import QualityAssurance from "../../MultiStepForm/QualityAssurance";
import io from "socket.io-client";

const ISSB_API_URL = process.env.NEXT_PUBLIC_ISSB_URL;
const AUTH_TOKEN = process.env.NEXT_PUBLIC_TOKEN;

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
  const isComplete = useMemo(() => {
    return questions.every((disclosure) => disclosure.disclosure_text?.trim());
  }, [questions]);
  const socketRef = useRef(null);
  

  // Set up Socket.IO
  useEffect(() => {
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
        // socketRef.current.emit("join_disclosure", { disclosure_id: id });
      });

      socketRef.current.on("connect_error", (error) => {
        console.error("[Socket.IO] Connection error:", error.message);
      });

      socketRef.current.on("disconnect", (reason) => {
        console.log("[Socket.IO] Disconnected from server:", reason);
      });
    };

    initialize();

    return () => {
      if (socketRef.current) {
        socketRef.current.disconnect();
        socketRef.current = null;
      }
    };
  }, []);

  return (
    <AccordionItem value={value} className="border-0">
      <AccordionTrigger className="font-semibold text-[#272727] bg-[#E6F2F4] p-2 mb-2 cursor-pointer hover:no-underline">
        <span className="w-full flex gap-2 items-center">
          {isComplete ? (
          <IoIosCheckmarkCircle className="inline text-[#07838F]" />
        ) : (
          <IoIosCheckmarkCircleOutline className="inline text-[#07838FCC]" />
        )}
        {titleID} {title}
        </span>
      </AccordionTrigger>
      <AccordionContent>
        {subtitle && <p className="text-[#494949] font-semibold">{subtitle}</p>}
        <div className="gap-4 flex flex-col text-[#272727]">
          {questions.map((question) => (
            <TextAreaGroup
              socketRef={socketRef}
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

        {/* {visibility.evidence && (
          <Evidence
            topicId={topicId}
            evidences={evidences}
          />
        )} */}

        {/* {visibility.performance && (
          <Performance
            topicId={topicId}
            quantitative_metrics={quantitative_metrics}
            qualitative_metrics={qualitative_metrics}
          />
        )} */}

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
