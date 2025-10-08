import Requests from '@/lib/api';
import React from 'react'

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import useToggleStore from '@/store/sharedStore';
import { useAlert } from '@/context/alert-context';
import Loading from '@/app/(hub)/Insights-reporing/stakeholder-engagement/_components/common/loading';
import LoadingSpinner from '@/components/ui/LoadingSpinner';


const WorkingPapersTable = () => {
  const [workPapers, setWorkPapers] = React.useState<any[]>([]);
  const [loading, setLoading] = React.useState<boolean>(false);

  const {isToggled} = useToggleStore();
  const { addAlert} = useAlert();

  const fetchWorkPapers = async () => {
    setLoading(true);
    try {
      const res = await Requests.Audit.getWorkPaper();
      setWorkPapers(res?.working_papers || []);
    } catch (error) {
      console.error("Failed to fetch working papers:", error);
    } finally {
      setLoading(false);
    }
  };

  React.useEffect(() => {
    fetchWorkPapers();
  }, [isToggled]);
  return (
    <div className="overflow-x-auto w-full ">
        {
            loading && <LoadingSpinner/>
        }
<Table className="min-w-full border border-strong rounded-xl">
  <TableHeader>
    <TableRow className="border-strong">
      <TableHead className="font-semibold">Ref</TableHead>
      <TableHead className="font-semibold">Title</TableHead>
      <TableHead className="font-semibold">Folder</TableHead>
      {/* <TableHead className="font-semibold">Owner</TableHead> */}
      <TableHead className="font-semibold">Version</TableHead>
      <TableHead className="font-semibold">Updated</TableHead>
    </TableRow>
  </TableHeader>

  <TableBody className="min-w-full">
    {workPapers.map((row) => (
      <TableRow key={row.id} className="border-strong">
        <TableCell className="py-4">{row.reference}</TableCell>
        <TableCell className="">{row.title}</TableCell>
        <TableCell>{row.folder || '-'}</TableCell>
        {/* <TableCell>{row.owner.name || 'Owner'}</TableCell> */}
        <TableCell>{row.version || 'Version'}</TableCell>
        <TableCell>
          {row.updated_at
            ? new Date(row.updated_at).toLocaleString(undefined, {
                year: "numeric",
                month: "short",
                day: "2-digit",
                hour: "2-digit",
                minute: "2-digit",
              })
            : ""}
        </TableCell>
      </TableRow>
    ))}
  </TableBody>
</Table>
    </div>
  )
}

export default WorkingPapersTable