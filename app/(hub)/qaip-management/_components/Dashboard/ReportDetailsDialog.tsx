import { Alert, AlertDescription } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { FileText } from 'lucide-react';
import { GrNotes } from 'react-icons/gr';

interface Report {
  id: number;
  date: string;
  assessedBy: string;
  conformance: number;
  coverage: number;
  status: string;
}

interface ReportDetailsDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  report: Report | null;
}

function ReportDetailsDialog({ open, onOpenChange, report }: ReportDetailsDialogProps) {
  if (!report) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="lg:max-w-4xl max-h-[90vh] overflow-y-auto border-border">
        <DialogHeader className="border-b-2 border-border-strong pb-2">
          <DialogTitle className="text-2xl">
            Assessment Report Details
            <div className="text-sm font-normal text-muted-foreground mt-1">
              September 1, 2025 • Jane Smith (CAE)
            </div>
          </DialogTitle>
        </DialogHeader>

        {/* Three Metric Cards */}
        <div className="grid grid-cols-3 gap-4 mt-4">
          <div className="border-l-4 border-yellow-500 rounded-lg p-4 text-center">
            <div className="text-3xl font-bold text-yellow-500">82%</div>
            <div className="text-sm text-muted-foreground mt-1">Conformance Rating</div>
          </div>
          <div className="border-l-4 border-blue-900 rounded-lg p-4 text-center">
            <div className="text-3xl font-bold text-blue-900">94%</div>
            <div className="text-sm text-muted-foreground mt-1">Coverage</div>
          </div>
          <div className="border-l-4 border-primary rounded-lg p-4 text-center">
            <div className="text-lg font-semibold text-primary">Internal Assessment</div>
            <div className="text-sm text-muted-foreground mt-1">Assessment Type</div>
          </div>
        </div>

        {/* Assessment Details */}
        <div className="border border-border rounded-lg p-4 mt-4">
          <h3 className="font-semibold mb-3 text-text-muted">Assessment Details</h3>
          <div className="space-y-2">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Report ID:</span>
              <span className="font-medium text-text-muted">QAIP-2025-001</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Assessment Period:</span>
              <span className="font-medium text-text-muted">Q3 2025</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Completion Date:</span>
              <span className="font-medium text-text-muted">September 1, 2025</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Next Review Due:</span>
              <span className="font-medium text-text-muted">September 1, 2026</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Overall Rating:</span>
              <span className="font-medium text-text-muted">Generally Conforms</span>
            </div>
          </div>
        </div>

        {/* Standards Breakdown */}
        <h3 className="font-semibold mt-6 mb-3 text-primary">Standards Breakdown by Rating</h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3  lg:grid-cols-5 gap-3">
          <div className="border border-border-muted rounded-lg p-4 text-center">
            <div className="text-2xl font-bold text-green-600">22</div>
            <div className="text-sm text-muted-foreground mt-1">Conforms</div>
          </div>
          <div className="border border-border-muted rounded-lg p-4 text-center">
            <div className="text-2xl font-bold text-blue-600">18</div>
            <div className="text-sm text-muted-foreground mt-1">Generally Conforms</div>
          </div>
          <div className="border border-border-muted rounded-lg p-4 text-center">
            <div className="text-2xl font-bold text-yellow-600">9</div>
            <div className="text-sm text-muted-foreground mt-1">Partially Conforms</div>
          </div>
          <div className="border border-border-muted rounded-lg p-4 text-center">
            <div className="text-2xl font-bold text-red-600">0</div>
            <div className="text-sm text-muted-foreground mt-1">Does Not Conform</div>
          </div>
          <div className="border border-border-muted rounded-lg p-4 text-center">
            <div className="text-2xl font-bold text-gray-600">3</div>
            <div className="text-sm text-muted-foreground mt-1">Not Assessed</div>
          </div>
        </div>

        {/* Assessment Summary Alert */}
        <Alert className="mt-4 rounded-none border-2 border-yellow-500 bg-yellow-50">
          <GrNotes className="h-4 w-4" color="#E69F00" />
          <AlertDescription>
            <div className="font-semibold mb-2 text-yellow-500">Assessment Summary Notes</div>
            <p className="text-sm text-text-muted">
              This internal quality assessment was conducted over a 6-week period covering all major
              domains of the GIAS 2025 framework. The audit function demonstrates strong conformance
              in Purpose & Authority (Domain 1) and Performing (Domain 5) with conformance rates of
              95% and 92% respectively.
            </p>
          </AlertDescription>
        </Alert>

        {/* Footer Buttons */}
        <div className="flex justify-between mt-6">
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button className="dark:text-white">
            <FileText className="mr-2 h-4 w-4" />
            Download Report
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}

export default ReportDetailsDialog;
