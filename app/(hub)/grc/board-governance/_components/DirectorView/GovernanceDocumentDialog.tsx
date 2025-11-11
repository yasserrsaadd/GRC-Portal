import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Download } from 'lucide-react';

interface GovernanceDocumentDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  documentTitle: string;
}

export function GovernanceDocumentDialog({
  open,
  onOpenChange,
  documentTitle,
}: GovernanceDocumentDialogProps) {
  const handleDownload = () => {
    // Download
    console.log('Download:', documentTitle);
  };

  const handlePreview = () => {
    // Preview
    console.log('Preview:', documentTitle);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="lg:max-w-3xl border-border">
        <DialogHeader className="border-b border-border-strong pb-4">
          <div className="flex items-center justify-between mt-3">
            <DialogTitle className="flex flex-col">
              <span className="font-normal">Document</span>
              <span className="text-lg font-semibold">{documentTitle}</span>
            </DialogTitle>

            <div className="flex items-center gap-4">
              <Button variant="outline" size="sm" onClick={() => onOpenChange(false)}>
                Cancel
              </Button>
              <Button
                variant="default"
                size="sm"
                onClick={handleDownload}
                className="flex items-center gap-2"
              >
                <Download className="h-4 w-4" />
                Download
              </Button>
            </div>
          </div>
        </DialogHeader>

        <div className="space-y-4 mt-4">
          <div className="border border-border rounded-lg p-4">
            <Button
              variant="outline"
              size="sm"
              className="bg-primary/15 text-primary hover:text-primary"
              onClick={handlePreview}
            >
              Preview
            </Button>
          </div>

          <div className="border border-border rounded-lg p-20 flex items-center justify-center bg-muted/20 min-h-[300px]">
            <p className="text-muted-foreground text-lg">[Document Preview Placeholder]</p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
