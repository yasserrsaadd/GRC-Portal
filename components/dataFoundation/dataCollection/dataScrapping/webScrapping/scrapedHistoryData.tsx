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
import { Calendar, CheckCircle, Clock, Hash, XCircle } from "lucide-react";

type ScrapedHistoryItem = {
  id: number;
  keywords: string[];
  urlCount: number;
  scrapedAt: string;
  status: "completed" | "failed" | "processing";
};

type ScrapedHistoryDataProps = {
  scrapedData: ScrapedHistoryItem[];
  loading: boolean;
};

const ScrapedHistoryData = ({ scrapedData, loading }: ScrapedHistoryDataProps) => {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleString();
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "completed":
        return <CheckCircle className="h-4 w-4 text-green-600" />;
      case "failed":
        return <XCircle className="h-4 w-4 text-red-600" />;
      case "processing":
        return <Clock className="h-4 w-4 text-yellow-600" />;
      default:
        return null;
    }
  };

  const getStatusBadge = (status: string) => {
    const variants = {
      completed: "bg-green-100 text-green-800",
      failed: "bg-red-100 text-red-800",
      processing: "bg-yellow-100 text-yellow-800"
    };

    return (
      <Badge className={variants[status as keyof typeof variants] || "bg-gray-100 text-gray-800"}>
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </Badge>
    );
  };

  if (loading) {
    return (
      <div className="mt-8 bg-background rounded-xl border p-6">
        <h2 className="text-xl font-semibold mb-4">Scraped History Data</h2>
        <div className="flex items-center justify-center py-8">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
          <span className="ml-2 text-muted-foreground">Loading history...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="mt-8 bg-background border-[#E8E7EA] dark:border-background p-6 border-2  rounded-2xl">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold">Scraped History Data</h2>
        <Button variant="outline" size="sm">
          Refresh
        </Button>
      </div>

      {scrapedData.length > 0 ? (
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Keywords</TableHead>
              <TableHead>URL Count</TableHead>
              {/* <TableHead>Status</TableHead> */}
              <TableHead>Scraped At</TableHead>
              <TableHead>Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {scrapedData.map((item) => (
              <TableRow key={item.id}>
                <TableCell>
                  <div className="flex flex-wrap gap-1">
                    {item.keywords.map((keyword) => (
                      <Badge key={keyword} variant="outline" className="text-xs">
                        {keyword}
                      </Badge>
                    ))}
                  </div>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    <Hash className="h-4 w-4 text-muted-foreground" />
                    <span>{item.urlCount}</span>
                  </div>
                </TableCell>
                {/* <TableCell>
                  <div className="flex items-center gap-2">
                    {getStatusIcon(item.status)}
                    {getStatusBadge(item.status)}
                  </div>
                </TableCell> */}
                <TableCell>
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm">{formatDate(item.scrapedAt)}</span>
                  </div>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    <Button variant="outline" size="sm">
                      View Results
                    </Button>
                    {/* {item.status === "failed" && (
                      <Button variant="outline" size="sm">
                        Retry
                      </Button>
                    )} */}
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      ) : (
        <div className="text-center py-8 text-muted-foreground">
          <div className="mb-2">No scraping history found</div>
          <div className="text-sm">Start scraping some URLs to see your history here</div>
        </div>
      )}
    </div>
  );
};

export default ScrapedHistoryData;