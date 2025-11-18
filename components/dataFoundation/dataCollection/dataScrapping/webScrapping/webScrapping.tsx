import { useState } from "react";
import KeywordInput from "./keywords";
import WebScrappingResult from "./webScrappingResult";

const WebScrapping = () => {

  const [keywords, setKeywords] = useState(["Carbon", "ESG"]);
  const [urls, setUrls] = useState<string[]>([]);

  const handleKeyWords = (newKeywords: string[]) => {
    setKeywords(newKeywords);
  };

  const handleSearch = () => {
    // Add your search logic here
    console.log("Searching with keywords:", keywords);
    // TODO: Implement actual web scraping logic and update urls state
    // setUrls(scrapedUrls);
  };

  return (
    <div>
        <KeywordInput 
          selectedKeywords={keywords} 
          setSelectedKeywords={handleKeyWords}
          onSearch={handleSearch}
        />

        <WebScrappingResult urls={urls} keywords={keywords} />
    </div>
  )
}

export default WebScrapping