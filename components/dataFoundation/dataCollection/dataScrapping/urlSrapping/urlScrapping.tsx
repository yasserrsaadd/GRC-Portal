import { type ChangeEvent, type FormEvent, useState } from "react";
import { Button, Input } from "@/components/common";
import { Spinner } from "@/components/ui/spinner";
import UrlScrappingCard from "./urlScrappingCard";

// Define types for the data we're using
type ScrapedData = {
    url: string;
    extracted_at?: string;
    summary?: string;
    content?: string;
    file_url?: string;
    id: string | number
};

const UrlScrapping = () => {
    const [url, setUrl] = useState<string>("");
    const [loading, setLoading] = useState<boolean>(false);
    const [data, setData] = useState<ScrapedData | null>(null);
    const [scrappedData, setScrappedData] = useState<ScrapedData[]>([]);

    // Example: Simulate scraping (replace with real API call)
    const handleScrape = async (e: FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            // Replace this with your actual scraping logic / fetch
            // Simulate async fetch
            await new Promise(res => setTimeout(res, 1200));
            // Example fake data
            const result: ScrapedData = {
                url,
                extracted_at: new Date().toISOString(),
                summary: "This is a summary of the content for " + url,
                content: "This is the scraped content of " + url,
                file_url: "https://example.com/file.pdf",
                id: Date.now()
            };
            setData(result);
            setScrappedData(prev => [result, ...prev]);
        } catch (err) {
            // Handle error state as needed
            setData(null);
        } finally {
            setLoading(false);
        }
    };


    return (
        <>
            <div
                className="mt-5 rounded-xl border-2 p-3"
            >
                <label className="font-medium mb-2">Enter a URL</label>
                <div className="flex mb-4 items-center gap-4">
                    <Input
                        name="scrape-url"
                        id="scrape-url"
                        value={url}
                        onChange={(e: ChangeEvent<HTMLInputElement>) => setUrl(e.target.value)}
                        type="text"
                        placeholder="https://example.com"
                    />
                    <Button
                        disabled={loading || !url}
                        type="submit"
                        className="flex items-center justify-center gap-2 bg-primary hover:bg-primary-active text-lg font-semibold w-32 transition duration-300"
                    >
                        Go
                        {loading && <Spinner/>}
                    </Button>
                </div>
            </div>

            {data && (
                <div className="mt-8 rounded-xl border-2 p-6">
                    <h2 className="text-xl font-semibold mb-4">Scraped Content</h2>
                    <div className="pb-4 mb-4">
                        <div>
                            <span className="font-medium">URL: </span>
                            <span>{data.url}</span>
                        </div>
                        <div>
                            <span className="font-medium">Date Scraped: </span>
                            <span>
                                {data.extracted_at
                                    ? new Date(data.extracted_at).toLocaleString(undefined, {
                                        year: "numeric",
                                        month: "short",
                                        day: "numeric",
                                        hour: "2-digit",
                                        minute: "2-digit",
                                    })
                                    : "--"}
                            </span>
                        </div>
                    </div>
                    <div className="mb-4">
                        <h3 className="font-semibold border-b mb-1">Summary</h3>
                        <p>
                            {data.summary || "No summary available."}
                        </p>
                    </div>
                    <div className="mb-6 pt-2">
                        <h3 className="font-semibold mb-1 border-b">Content</h3>
                        <div>{data.content || "No content available."}</div>
                    </div>
                    {data.file_url && (
                        <a
                            href={data.file_url}
                            download
                            className="ml-auto w-fit block px-6 py-2 rounded font-semibold hover:opacity-80 transition"
                        >
                            Download
                        </a>
                    )}
                </div>
            )}

{loading && <Spinner/>}

            {scrappedData && scrappedData.length > 0 && (
                <div className="relative mt-8 rounded-xl border-2 p-6">
                    <h2 className="text-xl font-semibold mb-4">Scrapped Data</h2>
                    <div className="grid grid-cols-1 md:grid-cols-1 gap-4">
                        {scrappedData.map((item, index) => (
                            <UrlScrappingCard item={item} key={index}/>
                        ))}
                    </div>
                </div>
            )}
        </>
    );
};

export default UrlScrapping;