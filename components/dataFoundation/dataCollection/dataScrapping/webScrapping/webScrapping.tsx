import { useState } from "react";
import KeywordInput from "./keywords";
import WebScrappingResult from "./webScrappingResult";

const WebScrapping = () => {

  const [keywords, setKeywords] = useState(["Carbon", "ESG"]);

  const handleKeyWords = (newKeywords: string[]) => {
    setKeywords(newKeywords);
  };

  return (
    <div>
        <KeywordInput selectedKeywords={keywords} setSelectedKeywords={handleKeyWords} />

        <WebScrappingResult />
    </div>
  )
}

export default WebScrapping