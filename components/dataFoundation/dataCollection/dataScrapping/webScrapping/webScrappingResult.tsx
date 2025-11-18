import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useAlert } from "@/context/alert-context";
import { useEffect, useState } from "react";
import ScrapedHistoryData from "./scrapedHistoryData";
import ScrappedResult from "./scrappedResult";

type WebScrappingResultProps = {
  urls: string[];
  keywords: string[];
  searchLoading?: boolean;
};

const WebScrappingResult = ({ urls, keywords, searchLoading = false }: WebScrappingResultProps) => {
  const { addAlert } = useAlert();

  type ScrapedHistoryItem = {
    id: number;
    keywords: string[];
    urlCount: number;
    scrapedAt: string;
    status: "completed" | "failed" | "processing";
  };

  type ScrapedResultUrl = {
    url: string;
    title: string;
    content: string;
    scrapedAt: string;
  };

  type MetadataType = {
    totalUrls: number;
    successfulScrapes: number;
    failedScrapes: number;
    keywords: string[];
  };

  const [scrapedHistory, setScrapedHistory] = useState<ScrapedHistoryItem[]>([]);
  const [scrapedHistoryLoading, setScrapedHistoryLoading] = useState(false);
  const [scrapeLoading, setScrapeLoading] = useState(false);

  // =============== Scrapped Data (Result) =========================
  const [scrapedResultUrls, setScrapedResultUrls] = useState<ScrapedResultUrl[]>([]);
  const [metadata, setMetadata] = useState<MetadataType | null>(null);

  // =============== Mock scraped history =========================
  const mockScrapedHistory: ScrapedHistoryItem[] = [
    {
      id: 1,
      keywords: ["Carbon", "ESG"],
      urlCount: 15,
      scrapedAt: "2024-11-15T10:30:00Z",
      status: "completed"
    },
    {
      id: 2,
      keywords: ["Sustainability", "Climate Change"],
      urlCount: 22,
      scrapedAt: "2024-11-14T14:20:00Z",
      status: "completed"
    },
    {
      id: 3,
      keywords: ["Renewable Energy"],
      urlCount: 8,
      scrapedAt: "2024-11-13T09:15:00Z",
      status: "failed"
    }
  ];

  // =============== urls to scrape Pagination =========================
  const PAGE_SIZE = 5;
  const [page, setPage] = useState(1);
  const paginatedData = urls.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  // =============== Selected urls to scrape  =========================
  const [selected, setSelected] = useState<string[]>([]);

  const handleSelectAll = (checked: boolean) => {
    const currentPageIds: string[] = paginatedData as string[];
    if (checked) {
      setSelected((prev) =>
        Array.from(new Set([...(prev ?? []), ...currentPageIds]))
      );
    } else {
      setSelected((prev) =>
        (prev ?? []).filter((id) => !currentPageIds.includes(id))
      );
    }
  };

const handleSelectRow = (url: string, checked: boolean) => {
  if (checked) {
    setSelected((prev) => [...prev, url]);
  } else {
    setSelected((prev) => prev.filter((item) => item !== url));
  }
};

  // Check if all rows on current page are selected
  const allCurrentPageSelected =
    paginatedData.every((row) => selected.includes(row)) &&
    paginatedData.length > 0;



  // first call /web/scrape api and keywords
  const scrapeStepOne = async (e: React.FormEvent) => {
    e.preventDefault();

    if (scrapedResultUrls.length > 0) {
      scrapeStepTwo();
    } else {
      try {
        setScrapeLoading(true);
        
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 2000));
        
        // Mock scraped result URLs
        // const mockResultUrls: ScrapedResultUrl[] = selected.map(url => ({
        //   url,
        //   title: `Scraped content from ${new URL(url).hostname}`,
        //   content: `Mock scraped content for ${url}`,
        //   scrapedAt: new Date().toISOString()
        // }));
        
        // setScrapedResultUrls(mockResultUrls);
        // setMetadata({
        //   totalUrls: selected.length,
        //   successfulScrapes: mockResultUrls.length,
        //   failedScrapes: 0,
        //   keywords: keywords
        // });

        // addAlert({
        //   type: "success",
        //   title: "Scraping Completed",
        //   description: `Successfully scraped ${mockResultUrls.length} URLs`,
        //   duration: 4000,
        // });
        throw new Error("Simulated scraping error");
        
        
      } catch (error: any) {
        addAlert({
          type: "error",
          title: "Scrape Failed",
          description: error.response?.data?.error || "Failed to scrape URL",
          duration: 4000,
        });
      } finally {
        setScrapeLoading(false);
      }
    }
  };

  // second call /web/add_urls and metadata
  const scrapeStepTwo = async () => {
    try {
      setScrapeLoading(true);
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // addAlert({
      //   type: "success",
      //   title: "URLs Added Successfully",
      //   description: "Scraped URLs have been added to your data collection",
      //   duration: 4000,
      // });

      // Refresh history
      // getScrappedData();
      throw new Error("Simulated scraping error");

    
    } catch (error: any) {
      addAlert({
        type: "error",
        title: "Add URLs Failed",
        description: error.response?.data?.error || "Failed to scrape URL",
        duration: 4000,
      });
    } finally {
      setScrapeLoading(false);
    }
  };

  // scrapped history data
  const getScrappedData = async () => {
    setScrapedHistoryLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      setScrapedHistory(mockScrapedHistory);
    } catch (error: any) {
      addAlert({
        type: "error",
        title: "Load History Failed",
        description: error.response?.data?.error || "Failed to scrape URL",
        duration: 4000,
      });
    } finally {
      setScrapedHistoryLoading(false);
    }
  };

  useEffect(() => {
    getScrappedData();
  }, []);

  return (
    <>
      <div className="mt-8 bg-background border-[#E8E7EA] dark:border-background p-6 border-2  rounded-2xl">
        <h2 className="text-xl font-semibold mb-4">URLs for Scraping</h2>
        
        {searchLoading ? (
          <div className="flex items-center justify-center py-8">
            <div className="submit-loader mr-2" />
            <span>Searching for URLs...</span>
          </div>
        ) : urls.length > 0 ? (
          <>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-12">
                    <Checkbox
                      checked={allCurrentPageSelected}
                      onCheckedChange={(checked) =>
                        handleSelectAll(checked as boolean)
                      }
                      aria-label="Select all URLs"
                    />
                  </TableHead>
                  <TableHead>URLs</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {paginatedData.map((row) => (
                  <TableRow key={row}>
                    <TableCell>
                      <Checkbox
                        checked={selected.includes(row)}
                        onCheckedChange={(checked) =>
                          handleSelectRow(row, checked as boolean)
                        }
                        aria-label={`Select URL ${row}`}
                      />
                    </TableCell>
                    <TableCell>
                      <span className="break-all">{row}</span>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
            <div className="flex items-center justify-between mt-4">
              <span className="text-sm text-muted-foreground">
                Showing {(page - 1) * PAGE_SIZE + 1} to{" "}
                {Math.min(page * PAGE_SIZE, urls.length)} of {urls.length}
              </span>
              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setPage(Math.max(1, page - 1))}
                  disabled={page === 1}
                >
                  Previous
                </Button>
                <span className="text-sm">
                  Page {page} of {Math.ceil(urls.length / PAGE_SIZE)}
                </span>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setPage(Math.min(Math.ceil(urls.length / PAGE_SIZE), page + 1))}
                  disabled={page === Math.ceil(urls.length / PAGE_SIZE)}
                >
                  Next
                </Button>
              </div>
              <Button
                disabled={selected.length === 0 || scrapeLoading}
                onClick={scrapeStepOne}
                className="flex items-center justify-center gap-2"
              >
                Scrape Selected URLs
                {scrapeLoading && <div className="submit-loader" />}
              </Button>
            </div>
          </>
        ) : (
          <div className="text-center py-8 text-muted-foreground">
            <p>No URLs found. Use the search above to find URLs for scraping.</p>
          </div>
        )}
      </div>

      {scrapedResultUrls.length > 0 && (
        <ScrappedResult
          urls={scrapedResultUrls}
          keyWords={keywords}
          metadata={metadata}
        />
      )}

      <ScrapedHistoryData
        scrapedData={scrapedHistory}
        loading={scrapedHistoryLoading}
      />
    </>
  );
};

export default WebScrappingResult;