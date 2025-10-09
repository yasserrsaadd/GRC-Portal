"use client";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";


export function ReusableTable({data }: {data: any[]}) {
  return (
    <div className="overflow-x-auto w-full ">
<Table className="min-w-full border border-strong rounded-xl">
  <TableHeader>
    <TableRow className="border-strong">
      <TableHead className="font-semibold">Code</TableHead>
      <TableHead className="font-semibold">Title</TableHead>
      <TableHead className="font-semibold">Owner</TableHead>
      <TableHead className="font-semibold">Priority</TableHead>
      <TableHead className="font-semibold">Status</TableHead>
      {/* <TableHead className="font-semibold">Evidence</TableHead> */}
      <TableHead className="font-semibold">Remediation Actions</TableHead>
    </TableRow>
  </TableHeader>

  <TableBody className="min-w-full">
    {data.map((row) => (
      <TableRow key={row.id} className="border-strong">
        <TableCell className="font-semibold py-5">
          {row.code}
        </TableCell>
        <TableCell>
          {row.title}
        </TableCell>
        <TableCell>
          {row.owner?.name || "-"}
        </TableCell>
        <TableCell>
          {row.priority}
        </TableCell>
        <TableCell>
          {row.status}
        </TableCell>
        {/* <TableCell>
          {row.evidence || "-"}
        </TableCell> */}
        <TableCell>
          {row.remediation_actions || "-"}
        </TableCell>
      </TableRow>
    ))}
  </TableBody>
</Table>
    </div>
  );
}
