import { useEffect, useState } from "react";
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

const WebScrappingResult = () => {
  const { addAlert } = useAlert();

  const [scrapedHistory, setScrapedHistory] = useState([]);
  const [scrapedHistoryLoading, setScrapedHistoryLoading] = useState(false);

  // search loading
  const [loading, setLoading] = useState(false);
  const [scrapeLoading, setScrapeLoading] = useState(false);

  // =============== Scrapped Data (Result) =========================
  const [scrapedResultUrls, setScrapedResultUrls] = useState([]);
  const [metadata, setMetadata] = useState(null);

  // =============== urls to scrape =========================
  const [urls, setUrls] = useState([]);
  const [keywords, setKeywords] = useState(["Carbon", "ESG"]);

  // =============== urls to scrape Pagination =========================
  const PAGE_SIZE = 5;
  const [page, setPage] = useState(1);
  const paginatedData = urls.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  // =============== Selected urls to scrape  =========================
  const [selected, setSelected] = useState<string[]>([]);
  const [selectAll, setSelectAll] = useState(false);

  const handleSelectAll = (checked: boolean) => {
    setSelectAll(checked);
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

  // =============== Search Function =========================
  const searchFunction = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!keywords.length) {
      addAlert({
        type: "error",
        title: "Missing keyword",
        description: "Please add at least one keyword",
        duration: 4000,
      });
      return;
    }
    try {
      setLoading(true);
    //   const response = await requests.scrapping.post(
    //     "/keywords/search",
    //     { keywords: keywords, provider: "google" },
    //     {
    //       headers: { "Scraper-Type": "static" },
    //     }
    //   );
    //   setUrls(response.data.urls);
    //   addAlert({
    //     type: "success",
    //     title: "Search Started",
    //     description: response.data.message,
    //     duration: 3000,
    //   });
    } catch (error: any) {
      addAlert({
        type: "error",
        title: "Scrape Failed",
        description: error.response?.data?.message || "Failed to scrape URL",
        duration: 4000,
      });
    } finally {
      setLoading(false);
    }
  };

  // first call /web/scrape api and keywords
  const scrapeStepOne = async (e: React.FormEvent) => {
    e.preventDefault();

    if (scrapedResultUrls.length > 0) {
      scrapeStepTwo();
    } else {
      try {
        setScrapeLoading(true);
        // const response = await requests.scrapping.post(
        //   "/web/scrape",
        //   {
        //     urls: selected,
        //     keywords: keywords,
        //   },
        //   {
        //     headers: { "Scraper-Type": "static" },
        //   }
        // );
        // setScrapedResultUrls(response.data.data.data);
        // setMetadata(response.data.data.metadata);

        // addAlert({
        //   type: "success",
        //   title: "Scrape Complete",
        //   description: response.data.message,
        //   duration: 3000,
        // });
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
    //   const response = await requests.scrapping.post(
    //     "/web/add_urls",
    //     {
    //       metadata_id: metadata.id,
    //       urls: selected,
    //     },
    //     {
    //       headers: { "Scraper-Type": "static" },
    //     }
    //   );
    //   setScrapedResultUrls(response.data.data.data);
    //   setMetadata(response.data.data.metadata);
    //   addAlert({
    //     type: "success",
    //     title: "Scrape URLs Added",
    //     description: response.data.message,
    //     duration: 3000,
    //   });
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
    //   const res = await requests.scrapping.get("/web/get_scraped_data");
    //   setScrapedHistory(res.data.data);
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
    
      <div className="mt-8 bg-background rounded-xl border p-6">
        <h2 className="text-xl font-semibold mb-4">URLs for Scraping</h2>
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
        </>
        <div className="flex items-center justify-between mt-4">
          <span className="text-sm text-muted-foreground">
            Showing {(page - 1) * PAGE_SIZE + 1} to{" "}
            {Math.min(page * PAGE_SIZE, urls.length)} of {urls.length}
          </span>
          {/* <Pagination
            total={Math.ceil(urls.length / PAGE_SIZE)}
            value={page}
            onChange={setPage}
            size="sm"
            radius="xl"
          /> */}
          <Button
            disabled={selected.length === 0 || scrapeLoading}
            onClick={scrapeStepOne}
            className="flex items-center justify-center gap-2"
          >
            Scrape Selected URLs
            {scrapeLoading && <div className="submit-loader" />}
          </Button>
        </div>
      </div>

      {/* {scrapedResultUrls.length > 0 && (
        <ScrappedResult
          urls={scrapedResultUrls}
          keyWords={keywords}
          metadata={metadata}
        />
      )} */}

      {/* <ScrapedHistoryData
        scrapedData={scrapedHistory}
        loading={scrapedHistoryLoading}
      /> */}
    </>
  );
};

export default WebScrappingResult;