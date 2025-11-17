import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Archive, Download, Eye, MoreVertical } from 'lucide-react';
import { useState } from 'react';
import ReportDetailsDialog from './ReportDetailsDialog';

interface Report {
  id: number;
  date: string;
  assessedBy: string;
  conformance: number;
  coverage: number;
  status: 'draft' | 'published' | 'archived';
}

interface ReportsTableProps {
  searchQuery: string;
  statusFilter: string;
}

const mockReports: Report[] = [
  {
    id: 1,
    date: '01/10/2025',
    assessedBy: 'K. Patel',
    conformance: 83,
    coverage: 95,
    status: 'draft',
  },
  {
    id: 2,
    date: '15/09/2025',
    assessedBy: 'J. Smith',
    conformance: 92,
    coverage: 88,
    status: 'published',
  },
  {
    id: 3,
    date: '01/09/2025',
    assessedBy: 'M. Johnson',
    conformance: 78,
    coverage: 91,
    status: 'archived',
  },
];

function ReportsTable({ searchQuery, statusFilter }: ReportsTableProps) {
  const [selectedReport, setSelectedReport] = useState<Report | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);

  const filteredReports = mockReports.filter((report) => {
    const matchesSearch =
      report.assessedBy.toLowerCase().includes(searchQuery.toLowerCase()) ||
      report.date.includes(searchQuery);
    const matchesStatus = statusFilter === 'all' || report.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const getStatusBadge = (status: string) => {
    const variants = {
      draft: { bg: 'bg-gray-100', text: 'text-gray-700', label: 'Draft' },
      published: { bg: 'bg-green-100', text: 'text-green-700', label: 'Published' },
      archived: { bg: 'bg-blue-100', text: 'text-blue-700', label: 'Archived' },
    };
    const variant = variants[status as keyof typeof variants];
    return (
      <Badge className={`${variant.bg} ${variant.text} hover:${variant.bg}`}>{variant.label}</Badge>
    );
  };

  const handleViewDetails = (report: Report) => {
    setSelectedReport(report);
    setDialogOpen(true);
  };

  return (
    <>
      <div className="rounded-md border border-border">
        <Table>
          <TableHeader className="bg-bg-3">
            <TableRow className="border-border">
              <TableHead className="py-4 text-center">Report Date</TableHead>
              <TableHead className="py-4 text-center">Assessed By</TableHead>
              <TableHead className="py-4 text-center">Conformance</TableHead>
              <TableHead className="py-4 text-center">Coverage</TableHead>
              <TableHead className="py-4 text-center">Status</TableHead>
              <TableHead className="py-4 text-center">Action</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredReports.map((report) => (
              <TableRow key={report.id} className="border-border">
                <TableCell className="font-medium py-8 text-center">{report.date}</TableCell>
                <TableCell className="py-8 text-center">{report.assessedBy}</TableCell>
                <TableCell className="py-8 text-center">
                  <Badge className="bg-green-100 text-green-700 hover:bg-green-100">
                    {report.conformance}%
                  </Badge>
                </TableCell>
                <TableCell className="py-8 text-center">
                  <Badge className="bg-blue-100 text-blue-700 hover:bg-blue-100">
                    {report.coverage}%
                  </Badge>
                </TableCell>
                <TableCell className="py-8 text-center">{getStatusBadge(report.status)}</TableCell>
                <TableCell className="py-8 text-center">
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild className="bg-bg-light">
                      <Button variant="ghost" className="h-8 w-8 p-0">
                        <MoreVertical className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="bg-bg-light border-border">
                      <DropdownMenuItem
                        onClick={() => handleViewDetails(report)}
                        className="hover:bg-accent text-text-muted"
                      >
                        <Eye className="mr-2 h-4 w-4 text-text-muted" />
                        View Details
                      </DropdownMenuItem>
                      <DropdownMenuItem className="hover:bg-accent text-text-muted">
                        <Download className="mr-2 h-4 w-4 text-text-muted" />
                        Download
                      </DropdownMenuItem>
                      <DropdownMenuItem className="hover:bg-accent text-text-muted">
                        <Archive className="mr-2 h-4 w-4 text-text-muted" />
                        Archive
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
      <ReportDetailsDialog  open={dialogOpen} onOpenChange={setDialogOpen} report={selectedReport} />
    </>
  );
}

export default ReportsTable;
