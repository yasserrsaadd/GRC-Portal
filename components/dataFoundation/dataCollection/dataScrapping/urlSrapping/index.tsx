import { Button, Input } from "@/components/common";
import { Card, CardContent } from "@/components/ui/card";
import { Spinner } from "@/components/ui/spinner";
import { Trash2 } from "lucide-react";
import { type ChangeEvent, type FormEvent, useEffect, useState } from "react";

// Define types for the data we're using
type ScrapedData = {
    id: number;
    url: string;
    dateScraped: string;
    summary: string;
    content: string;
};

// Mock data pool to randomly select from
const mockDataPool = [
    {
        id: 1,
        url: 'https://github.com/',
        dateScraped: 'Jun 26, 2025, 01:22 PM',
        summary: 'Join the world\'s most widely adopted AI-powered developer platform to build the technologies that redefine what\'s possible.',
        content: 'Whether you are scaling your development process or just learning how to code, GitHub is where you belong. Join the world\'s most widely adopted AI-powered developer platform to build the technologies that redefine what\'s possible.'
    },
    {
        id: 2,
        url: 'https://www.levelupsg.co/',
        dateScraped: 'Jul 6, 2025, 05:47 PM',
        summary: 'I had the pleasure of interacting with the impressive LevelUp team a combination of experts and rising stars, all passionately committed to ESG.',
        content: 'I had the pleasure of interacting with the impressive LevelUp team a combination of experts and rising stars, all passionately committed to ESG. Their competence, expertise, and positive energy are exceptional. They embrace diversity, foster a global mindset, and their passion is truly inspiring Dr. Maria Rodriguez Environmental, Social and Governance (ESG) Reporting and Controls Lead @Caplugent'
    },
    {
        id: 3,
        url: 'https://github.com/',
        dateScraped: 'Jun 26, 2025, 01:22 PM',
        summary: 'Join the world\'s most widely adopted AI-powered developer platform to build the technologies that redefine what\'s possible.',
        content: 'Whether you are scaling your development process or just learning how to code, GitHub is where you belong. Join the world\'s most widely adopted AI-powered developer platform to build the technologies that redefine what\'s possible.'
      },
      {
        id: 4,
        url: 'https://app.manaxi.tech/learning/9/2/t/classroom?location=Direct%20Link',
        dateScraped: 'Jul 7, 2025, 08:52 AM',
        summary: 'No summary available.',
        content: 'No content available.'
      },
      {
        id: 5,
        url: 'https://www.levelupsg.co/',
        dateScraped: 'Jul 22, 2025, 12:23 PM',
        summary: 'I had the pleasure of interacting with the impressive LevelUp team a combination of experts and rising stars, all passionately committed to ESG.',
        content: 'I had the pleasure of interacting with the impressive LevelUp team a combination of experts and rising stars, all passionately committed to ESG. Their competence, expertise, and positive energy are exceptional. They embrace diversity, foster a global mindset, and their passion is truly inspiring Dr. Maria Rodriguez Environmental, Social and Governance (ESG) Reporting and Controls Lead @Caplugent'
      },
      {
        id: 6,
        url: 'https://www.levelupsg.co/carbon',
        dateScraped: 'Jul 22, 2025, 12:23 PM',
        summary: '© 2025 LevelUp ESG Ltd. London, UK',
        content: '© 2025 LevelUp ESG Ltd. London, UK'
      },
];

const UrlScrapping = () => {
    const [url, setUrl] = useState<string>("");
    const [loading, setLoading] = useState<boolean>(false);
    const [scrapedData, setScrapedData] = useState<ScrapedData[]>([]);

    // Load initial mock data when component mounts
    useEffect(() => {
        const initialData = mockDataPool.slice(0, 3).map((item, index) => ({
            ...item,
            id: Date.now() + index,
            dateScraped: new Date(Date.now() - (index * 24 * 60 * 60 * 1000)).toLocaleString(undefined, {
                year: "numeric",
                month: "short",
                day: "numeric",
                hour: "2-digit",
                minute: "2-digit",
            })
        }));
        setScrapedData(initialData);
    }, []);

    const handleScrape = async (e: FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            // Simulate async fetch
            await new Promise(res => setTimeout(res, 1200));
            
            // Get random mock data
            const randomMockData = mockDataPool[Math.floor(Math.random() * mockDataPool.length)];
            
            // Create new scraped data entry
            const result: ScrapedData = {
                id: Date.now(),
                url,
                dateScraped: new Date().toLocaleString(undefined, {
                    year: "numeric",
                    month: "short",
                    day: "numeric",
                    hour: "2-digit",
                    minute: "2-digit",
                }),
                summary: randomMockData.summary,
                content: randomMockData.content
            };
            
            // Add to scraped data history
            setScrapedData(prev => [result, ...prev]);
            
            // Clear the URL input
            setUrl("");
        } catch (err) {
            // Handle error state as needed
            console.error('Scraping failed:', err);
        } finally {
            setLoading(false);
        }
    };

    const handleDownload = (item: ScrapedData) => {
        const content = `URL: ${item.url}\nDate Scraped: ${item.dateScraped}\nSummary: ${item.summary}\n\nContent:\n${item.content}`;
        const blob = new Blob([content], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `scrape_${item.id}.txt`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    };

    const handleDelete = (id: number) => {
        setScrapedData(prev => prev.filter(item => item.id !== id));
    };


    return (
        <>
            <div className="mt-5 bg-background rounded-xl border-2 border-accent p-3">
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
                        onClick={handleScrape}
                        type="submit"
                        className="flex items-center justify-center gap-2 bg-primary hover:bg-primary-active text-lg text-white font-semibold w-32 transition duration-300"
                    >
                        Go
                        {loading && <Spinner/>}
                    </Button>
                </div>
            </div>

            {/* Scraped Data History */}
            <div className="min-h-screen bg-background rounded-xl p-6 mt-6">
                <div className="max-w-full mx-auto">
                    <h2 className="text-lg font-bold mb-6">Scrapped Data</h2>
                    
                    {scrapedData.length === 0 ? (
                        <Card className="bg-background border-2 border-dashed">
                            <CardContent className="flex flex-col items-center justify-center py-12">
                                <div className="mb-2">
                                    <svg className="w-16 h-16 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                                    </svg>
                                </div>
                                <h3 className="text-lg font-semibold mb-1">No scrapped data</h3>
                                <p className="text-sm">Your scraping history is empty</p>
                            </CardContent>
                        </Card>
                    ) : (
                        <div className="space-y-4">
                            {scrapedData.map((item) => (
                                <Card key={item.id} className="bg-background shadow-sm hover:shadow-md transition-shadow">
                                    <CardContent className="p-6">
                                        <div className="mb-3">
                                            <div className="text-sm font-medium mb-1">
                                                URL: <span className="text-teal-600">{item.url}</span>
                                            </div>
                                            <div className="text-xs">
                                                Date Scraped: {item.dateScraped}
                                            </div>
                                        </div>
                                        
                                        <div className="mb-3">
                                            <div className="text-sm font-semibold mb-1">Summary:</div>
                                            <div className="text-sm">{item.summary}</div>
                                        </div>
                                        
                                        <div className="mb-4">
                                            <div className="text-sm font-semibold mb-1">Content:</div>
                                            <div className="text-sm leading-relaxed">{item.content}</div>
                                        </div>
                                        
                                        <div className="flex justify-between items-center">
                                            <button
                                                onClick={() => handleDelete(item.id)}
                                                className="text-red-500 hover:text-red-700 p-2 rounded hover:bg-red-50 transition-colors"
                                                aria-label="Delete"
                                            >
                                                <Trash2 className="w-4 h-4" />
                                            </button>
                                            <Button 
                                                onClick={() => handleDownload(item)}
                                                className="bg-primary hover:bg-primary-700 text-white"
                                            >
                                                Download
                                            </Button>
                                        </div>
                                    </CardContent>
                                </Card>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </>
    );
};

export default UrlScrapping;