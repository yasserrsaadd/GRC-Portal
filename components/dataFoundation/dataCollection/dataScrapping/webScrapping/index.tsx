import { useState } from "react";
import KeywordInput from "./keywords";
import WebScrappingResult from "./webScrappingResult";

const WebScrapping = () => {

  const [keywords, setKeywords] = useState(["Carbon", "ESG"]);
  const [urls, setUrls] = useState<string[]>([]);
  const [searchLoading, setSearchLoading] = useState(false);

  const handleKeyWords = (newKeywords: string[]) => {
    setKeywords(newKeywords);
  };

  const handleSearch = async () => {
    setSearchLoading(true);
    try {
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Mock 20 URLs based on keywords
      const mockUrls = generateMockUrls(keywords);
      setUrls(mockUrls);
    } finally {
      setSearchLoading(false);
    }
  };

  const generateMockUrls = (keywords: string[]): string[] => {
    const domains = [
      'sustainability.com',
      'esgtoday.com',
      'carbontrust.com',
      'greenbiz.com',
      'sustainablebrands.com',
      'climateaction.org',
      'renewableenergyworld.com',
      'environmentalleader.com',
      'csrwire.com',
      'triplepundit.com'
    ];

    const paths = [
      '/reports/annual-sustainability',
      '/news/carbon-emissions-reduction',
      '/insights/esg-framework',
      '/research/climate-change-impact',
      '/articles/renewable-energy-transition',
      '/studies/waste-management-solutions',
      '/publications/water-conservation',
      '/analysis/green-technology',
      '/whitepaper/environmental-compliance',
      '/case-study/sustainable-practices'
    ];

    const mockUrls: string[] = [];
    
    for (let i = 0; i < 20; i++) {
      const domain = domains[i % domains.length];
      const path = paths[i % paths.length];
      const keyword = keywords[i % keywords.length].toLowerCase().replace(/\s+/g, '-');
      mockUrls.push(`https://www.${domain}${path}-${keyword}-${i + 1}`);
    }

    return mockUrls;
  };

  return (
    <div>
        <KeywordInput 
          selectedKeywords={keywords} 
          setSelectedKeywords={handleKeyWords}
          onSearch={handleSearch}
          loading={searchLoading}
        />

        <WebScrappingResult urls={urls} keywords={keywords} searchLoading={searchLoading} />
    </div>
  )
}

export default WebScrapping