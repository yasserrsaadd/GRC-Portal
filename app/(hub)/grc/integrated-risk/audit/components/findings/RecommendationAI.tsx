import React, { useState } from 'react'
import { useAlert } from '@/context/alert-context';
import Requests from '@/lib/api';

interface RecommendationAIProp {
  handleChange: (field: string, value: string) => void;
  aiPrompt: string;
  close: () => void;
}


const RecommendationAI = ({handleChange,aiPrompt,close}:RecommendationAIProp) => {
  const { addAlert} = useAlert();
  const [aiTextRecommendations, setAiTextRecommendations] = useState("");
  const [recommendationsOutPutType, setRecommendationsOutPutType] =
    useState("");
  const [recommendationsAiLoad, setRecommendationsAiLoad] = useState(false);

    const recommendationAIFun = async () => {
      if (aiPrompt.length < 20) {
        addAlert({
          title: "Minimum character 20",
          type: "error",
          duration: 5000,
        });
        return;
      }
  
      const data = {
        processor: "recommendations",
        resources: {
          prompt: aiPrompt,
          output_type: recommendationsOutPutType,
        },
      };
      setRecommendationsAiLoad(true);
      try {
        const res = await Requests.GenAI.generateFindingsText(data);
        setAiTextRecommendations(res.ai_response.recommendations);
      } catch (er) {
        console.log("🚀 ~ recommendationAIFun ~ er:", er);
      }
      setRecommendationsAiLoad(false);
    };
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-overlay"
    >
      <div className="bg-page rounded-xl shadow-lg p-6 w-full max-w-lg relative max-h-1/2 overflow-y-scroll">
        {/* Close button in top right */}
        <button
          className="absolute top-3 right-3 text-gray-400 hover:text-gray-700 text-2xl font-bold"
          onClick={close}
          aria-label="Close"
          type="button"
        >
          &times;
        </button>
        <div>
          <div className="text-lg flex items-center gap-2 bg-gradient-to-r from-primary via-secondary to-primary bg-clip-text text-transparent font-semibold mb-4 text-start">
            <AIRecommendations />
            <span className="lg:text-xl font-bold ms-2 bg-gradient-to-r from-primary via-secondary to-primary text-transparent bg-clip-text ">
              Sustain AI
            </span>
          </div>
        </div>
        <hr className="mb-4 h-[2px] w-full bg-gradient-to-r from-primary via-secondary to-primary" />

        <div className="flex justify-end gap-2 mb-4">
          <button
            onClick={recommendationAIFun}
            className={`cursor-pointer px-3 py-1 ${
              recommendationsAiLoad
                ? "bg-primary-muted/20 text-primary"
                : "bg-gradient-to-r from-primary via-secondary to-primary text-white"
            }  font-semibold rounded-md disabled:opacity-50`}
            disabled={recommendationsAiLoad || recommendationsOutPutType === ""}
          >
            {recommendationsAiLoad ? "Loading..." : "Generate"}
          </button>
          <button
            onClick={() => {
              handleChange("recommendations", aiTextRecommendations);
              close();
            }}
            className={`cursor-pointer px-3 py-1  ${
              aiTextRecommendations.length > 0
                ? "bg-gradient-to-r from-primary via-secondary to-primary"
                : "bg-gray-400 cursor-not-allowed"
            } border-strong border font-semibold rounded-md `}
            disabled={aiTextRecommendations.length === 0}
          >
            Accept
          </button>
        </div>

        <div className="bg-gray-200 rounded-xl p-2 min-h-[48px]">
          {aiTextRecommendations}
        </div>

        <hr className="my-4" />

        <div className="flex justify-between w-full">
          <div className="flex justify-center gap-2">
            <button
              className={`px-3 py-1 border-[1px] border-border ${
                recommendationsOutPutType === "refine" &&
                "bg-accent text-white"
              } rounded-md cursor-pointer`}
              disabled={recommendationsAiLoad}
              onClick={() => setRecommendationsOutPutType("refine")}
            >
              {recommendationsAiLoad ? "Loading..." : "Refine"}
            </button>
            <button
              className={`px-3 py-1 border-[1px] border-border ${
                recommendationsOutPutType === "shorten" &&
                "bg-accent text-white"
              } rounded-md cursor-pointer`}
              disabled={recommendationsAiLoad}
              onClick={() => setRecommendationsOutPutType("shorten")}
            >
              {recommendationsAiLoad ? "Loading..." : "Shorten"}
            </button>
            <button
              className={`px-3 py-1 border-[1px] border-border ${
                recommendationsOutPutType === "lengthen" &&
                "bg-accent text-white"
              } rounded-md cursor-pointer`}
              disabled={recommendationsAiLoad}
              onClick={() => setRecommendationsOutPutType("lengthen")}
            >
              {recommendationsAiLoad ? "Loading..." : "Lengthen"}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}




export const AIRecommendations = ({ isColorWhite = false }) => {
    return (
      <svg
        width="30"
        height="32"
        viewBox="0 0 30 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M20.0667 16.2837C20.0588 16.1767 19.8567 16.0697 19.504 15.935C19.2782 15.8517 18.9929 15.7566 18.6798 15.6457C9.88675 12.8481 10.7189 3.86881 9.64107 6.88832C8.30567 11.5444 5.17121 14.6114 0.534945 15.9429C0.190196 16.0736 0 16.1846 0 16.2916C0 16.3986 0.190196 16.5095 0.534945 16.6403C5.17518 17.9717 8.30963 21.0428 9.64107 25.6949C10.7149 28.7104 9.89467 19.743 18.6521 16.9454C19.0721 16.7711 19.9875 16.5809 20.0667 16.2876V16.2837Z"
          fill={isColorWhite ? "#fff" : "url(#paint0_linear_4307_68821)"}
        />
        <path
          d="M29.9997 6.50787C29.9946 6.4383 29.8632 6.36873 29.6338 6.28112C29.487 6.22701 29.3014 6.16516 29.0979 6.09301C23.3801 4.27385 23.9212 -1.565 23.2204 0.398464C22.352 3.42611 20.3138 5.42049 17.299 6.28627C17.0748 6.3713 16.9512 6.44345 16.9512 6.51302C16.9512 6.58259 17.0748 6.65474 17.299 6.73977C20.3164 7.60555 22.3546 9.60251 23.2204 12.6276C23.9187 14.5885 23.3853 8.75734 29.0798 6.93818C29.353 6.8248 29.9482 6.70113 29.9997 6.51045V6.50787Z"
          fill={isColorWhite ? "#fff" : "url(#paint1_linear_4307_68821)"}
        />
        <path
          d="M29.9997 25.0489C29.9946 24.9793 29.8632 24.9097 29.6338 24.8221C29.487 24.768 29.3014 24.7062 29.0979 24.634C23.3801 22.8149 23.9212 16.976 23.2204 18.9395C22.352 21.9671 20.3138 23.9615 17.299 24.8273C17.0748 24.9123 16.9512 24.9845 16.9512 25.054C16.9512 25.1236 17.0748 25.1958 17.299 25.2808C20.3164 26.1466 22.3546 28.1435 23.2204 31.1686C23.9187 33.1295 23.3853 27.2984 29.0798 25.4792C29.353 25.3658 29.9482 25.2421 29.9997 25.0515V25.0489Z"
          fill={isColorWhite ? "#fff" : "url(#paint2_linear_4307_68821)"}
        />
        {!isColorWhite && (
          <defs>
            <linearGradient
              id="paint0_linear_4307_68821"
              x1="-0.377194"
              y1="3.32247"
              x2="24.1504"
              y2="5.46487"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="var(--primary)" />
              <stop offset="0.46" stopColor="var(--secondary)" />
              <stop offset="1" stopColor="var(--primary)" />
            </linearGradient>
            <linearGradient
              id="paint1_linear_4307_68821"
              x1="16.7059"
              y1="-1.92026"
              x2="32.6551"
              y2="-0.527146"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="var(--primary)" />
              <stop offset="0.46" stopColor="var(--secondary)" />
              <stop offset="1" stopColor="var(--primary)" />
            </linearGradient>
            <linearGradient
              id="paint2_linear_4307_68821"
              x1="16.7059"
              y1="16.6208"
              x2="32.6551"
              y2="18.0139"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="var(--primary)" />
              <stop offset="0.46" stopColor="var(--secondary)" />
              <stop offset="1" stopColor="var(--primary)" />
            </linearGradient>
          </defs>
        )}
      </svg>
  
  
    );
  };

export default RecommendationAI