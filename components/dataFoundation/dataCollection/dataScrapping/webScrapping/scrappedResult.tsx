import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Calendar, ExternalLink, Hash } from "lucide-react";

type ScrappedResultProps = {
  urls: Array<{
    url: string;
    title: string;
    content: string;
    scrapedAt: string;
  }>;
  keyWords: string[];
  metadata: {
    totalUrls: number;
    successfulScrapes: number;
    failedScrapes: number;
    keywords: string[];
  } | null;
};

const ScrappedResult = ({ urls, keyWords, metadata }: ScrappedResultProps) => {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleString();
  };

  return (
    <div className="mt-8 bg-background border-[#E8E7EA] dark:border-background p-6 border-2  rounded-2xl">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold">Scraping Results</h2>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <Hash className="h-4 w-4 text-muted-foreground" />
            <span className="text-sm text-muted-foreground">
              {metadata?.totalUrls} URLs processed
            </span>
          </div>
          <div className="flex items-center gap-2">
            <Calendar className="h-4 w-4 text-muted-foreground" />
            <span className="text-sm text-muted-foreground">
              {formatDate(new Date().toISOString())}
            </span>
          </div>
        </div>
      </div>

      {metadata && (
        <div className="mb-6 p-4 bg-muted/50 rounded-lg">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">
                {metadata.successfulScrapes}
              </div>
              <div className="text-sm text-muted-foreground">Successful</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-red-600">
                {metadata.failedScrapes}
              </div>
              <div className="text-sm text-muted-foreground">Failed</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600">
                {metadata.totalUrls}
              </div>
              <div className="text-sm text-muted-foreground">Total</div>
            </div>
          </div>
          
          <div className="mt-4">
            <div className="text-sm font-medium mb-2">Keywords used:</div>
            <div className="flex flex-wrap gap-2">
              {keyWords.map((keyword) => (
                <Badge key={keyword} variant="secondary">
                  {keyword}
                </Badge>
              ))}
            </div>
          </div>
        </div>
      )}

      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>URL</TableHead>
            <TableHead>Title</TableHead>
            <TableHead>Content Preview</TableHead>
            <TableHead>Scraped At</TableHead>
            <TableHead>Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {urls.map((item, index) => (
            <TableRow key={index}>
              <TableCell>
                <div className="flex items-center gap-2">
                  <ExternalLink className="h-4 w-4 text-muted-foreground" />
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 hover:underline max-w-xs truncate"
                  >
                    {item.url}
                  </a>
                </div>
              </TableCell>
              <TableCell>
                <span className="font-medium max-w-xs truncate block">
                  {item.title}
                </span>
              </TableCell>
              <TableCell>
                <span className="text-sm text-muted-foreground max-w-md truncate block">
                  {item.content}
                </span>
              </TableCell>
              <TableCell>
                <span className="text-sm">{formatDate(item.scrapedAt)}</span>
              </TableCell>
              <TableCell>
                <Button variant="outline" size="sm">
                  View Details
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      {urls.length === 0 && (
        <div className="text-center py-8 text-muted-foreground">
          No scraped results to display
        </div>
      )}
    </div>
  );
};

export default ScrappedResult;