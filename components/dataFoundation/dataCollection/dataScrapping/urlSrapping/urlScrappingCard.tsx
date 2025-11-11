import { Button } from "@/components/common";

type ScrapedData = {
    url: string;
    extracted_at?: string;
    summary?: string;
    content?: string;
    file_url?: string;
    id: string | number;
};

type UrlScrappingCardProps = {
    item: ScrapedData;
};

const UrlScrappingCard = ({ item }: UrlScrappingCardProps) => {

    const handleDelete = (id: string | number) => {};

    return (
        <div className="p-4 border rounded-lg shadow-sm">
            <div className="mb-2">
                <span className="font-medium">URL: </span>
                <span>{item.url}</span>
            </div>
            <div className="mb-2">
                <span className="font-medium">Date Scraped: </span>
                <span>
                    {item.extracted_at
                        ? new Date(item.extracted_at).toLocaleString(undefined, {
                              year: "numeric",
                              month: "short",
                              day: "numeric",
                              hour: "2-digit",
                              minute: "2-digit",
                          })
                        : "--"}
                </span>
            </div>
            <div className="mb-2">
                <span className="font-medium">Summary: </span>
                <span>{item.summary || "No summary available."}</span>
            </div>
            <div className="mb-2">
                <span className="font-medium">Content: </span>
                <p>{item.content || "No content available."}</p>
            </div>
            <div className="flex flex-wrap items-center justify-between w-full">
                <Button
                    onClick={() => handleDelete(item.id)}
                    className="text-sm rounded px-3 py-1 transition"
                >
                    Delete
                </Button>
            </div>
        </div>
    );
};

export default UrlScrappingCard;