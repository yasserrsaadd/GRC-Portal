import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Search } from 'lucide-react';
import { useState } from 'react';
import { AiFillCaretDown } from 'react-icons/ai';
import { TbReportAnalytics } from 'react-icons/tb';
import ReportsTable from './ReportsTable';

function ReportHistory() {
  const [show, setShow] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  function handleShowReports() {
    setShow((show) => !show);
  }

  return (
    <div className="mt-5">
      <div
        className="p-5 bg-primary text-white flex justify-between items-center rounded-md cursor-pointer hover:bg-primary/80 transition-all duration-300"
        onClick={handleShowReports}
      >
        <div className="flex gap-2 items-center text-2xl">
          <TbReportAnalytics size={32} /> <p>Report History</p>
        </div>
        <div>
          <AiFillCaretDown
            size={32}
            className={`transition-transform duration-300 ${show ? 'rotate-180' : ''}`}
          />
        </div>
      </div>
      <div
        className={`border border-border rounded-md p-4 mt-5 transition-all duration-300 ${
          show ? 'block' : 'hidden'
        }`}
      >
        <div className="flex gap-3 mb-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
            <Input
              type="text"
              placeholder="Search reports..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Filter by status" />
            </SelectTrigger>
            <SelectContent className="border-border">
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="draft">Draft</SelectItem>
              <SelectItem value="published">Published</SelectItem>
              <SelectItem value="archived">Archived</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <ReportsTable searchQuery={searchQuery} statusFilter={statusFilter} />
      </div>
    </div>
  );
}

export default ReportHistory;
