"use client";

import Loading from "@/components/Loading";
import {
    Dialog,
    DialogContent,
} from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import type { ReportHistoryItem } from "@/lib/types/collect.types";

interface ReportHistoryProps {
  opened: boolean;
  onClose: () => void;
  data: ReportHistoryItem[] | null;
  loading: boolean;
}

export default function ReportHistory({
  opened,
  onClose,
  data,
  loading,
}: ReportHistoryProps) {
  const rows = data?.map((item, idx) => (
    <TableRow
      key={`${item?.id}-${idx}`}
      className="text-sm font-bold text-muted-foreground text-center"
    >
      <TableCell className="text-center">
        <p>{item.created_at?.split("T")[0]}</p>
      </TableCell>
      <TableCell className="text-center">
        <p>{item.created_at?.split("T")[1]?.substring(0, 5)}</p>
      </TableCell>
      <TableCell className="text-center">
        <p>{item.reporting_year}</p>
      </TableCell>
      <TableCell className="text-center max-w-[200px]">
        <a
          href={item.report_url}
          target="_blank"
          rel="noopener noreferrer"
          className="text-primary hover:underline truncate block max-w-full"
          title={item.report_url}
        >
          {new URL(item.report_url).pathname.split("/").pop()}
        </a>
      </TableCell>
    </TableRow>
  ));

  return (
    <Dialog open={opened} onOpenChange={onClose}>
      <DialogContent className="max-w-[95vw] w-full max-h-[90vh] flex flex-col p-0 overflow-hidden">
        <div className="flex-1 flex flex-col min-h-0 overflow-hidden">
          {loading ? (
            <div className="flex items-center justify-center flex-1 p-8">
              <Loading />
            </div>
          ) : (
            <ScrollArea className="flex-1 w-full">
              <div className="p-4">
                <Table className="w-full bg-background rounded-xl text-muted-foreground">
                  <TableHeader className="border-b-2 border-border-strong pb-4 text-primary font-bold text-base">
                    <TableRow>
                      <TableHead className="text-center">Date</TableHead>
                      <TableHead className="text-center">Timestamp</TableHead>
                      <TableHead className="text-center">Report Year</TableHead>
                      <TableHead className="text-center">Report URL</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {rows && rows.length > 0 ? (
                      rows
                    ) : (
                      <TableRow>
                        <TableCell colSpan={4} className="text-center">
                          No report history available
                        </TableCell>
                      </TableRow>
                    )}
                  </TableBody>
                </Table>
              </div>
            </ScrollArea>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}

