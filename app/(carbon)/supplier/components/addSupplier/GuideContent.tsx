"use client";
import { Separator } from "@/components/ui/separator";

export default function GuideContent() {
  return (
    <div className="space-y-4 text-sm leading-6">
      <p className="text-muted-foreground">
        This guide explains the key sections of your dashboard and how to customize widgets.
      </p>
      <Separator />
      <ol className="list-decimal pl-5 space-y-2">
        <li><strong>Filters:</strong> Use the top bar to filter by date range, product, or segment.</li>
        <li><strong>Widgets:</strong> Reorder by drag & drop. Click the ••• menu to configure.</li>
        <li><strong>Exports:</strong> Use “Export” to download CSV or image snapshots.</li>
      </ol>
      <p className="text-muted-foreground">
        Need more help? Contact support from the footer.
      </p>
    </div>
  );
}
