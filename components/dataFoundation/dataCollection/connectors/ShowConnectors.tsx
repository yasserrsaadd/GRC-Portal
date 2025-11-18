import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Spinner } from "@/components/ui/spinner";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import cx from "clsx";
import { useEffect, useState } from "react";
import { RiDeleteBin6Line, RiInboxLine } from "react-icons/ri";
import { toast } from "sonner";

// Define the connector type
interface Connector {
  id: number;
  client: string;
  name: string;
  created_at: string;
  created_by: string;
}

// Mock data for demonstration
// const mockConnectors: Connector[] = [
//   {
//     id: 1,
//     client: "PostgreSQL",
//     name: "Production DB",
//     created_at: "2024-01-15T10:30:00Z",
//     created_by: "John Doe"
//   },
//   {
//     id: 2,
//     client: "MySQL",
//     name: "Analytics DB",
//     created_at: "2024-02-20T14:45:00Z",
//     created_by: "Jane Smith"
//   },
//   {
//     id: 3,
//     client: "MongoDB",
//     name: "User Data Store",
//     created_at: "2024-03-10T09:15:00Z",
//     created_by: "Mike Johnson"
//   },
//   {
//     id: 4,
//     client: "Redis",
//     name: "Cache Layer",
//     created_at: "2024-03-25T16:20:00Z",
//     created_by: "Sarah Wilson"
//   },
//   {
//     id: 5,
//     client: "Elasticsearch",
//     name: "Search Index",
//     created_at: "2024-04-05T11:45:00Z",
//     created_by: "David Brown"
//   }
// ];

// Empty connectors for testing empty state
const mockConnectors: Connector[] = [];

interface ShowConnectorsProps {
  data?: Connector[];
  loading?: boolean;
  getTableData?: () => void;
}

export default function ShowConnectors({ data = mockConnectors, loading = false, getTableData = () => {} }: ShowConnectorsProps) {
 const [selection, setSelection] = useState<number[]>([]);
 const [DelLoading, setLoading] = useState(false);
 
 useEffect(() => {
  getTableData();
 }, []);

 const del = async (connector_id: number) => {
  try {
   setLoading(true);
   toast.loading("Deleting connector...", { id: `delete-${connector_id}` });
   
   // Simulate API call delay
   await new Promise(resolve => setTimeout(resolve, 2000));
   
   // Simulate  error 
   if (true) {
    throw new Error("Failed to delete connector");
   }
   
  } catch (error) {
   setLoading(false);
   toast.error("Failed to delete connector. Please try again.", { 
    id: `delete-${connector_id}`,
    description: error instanceof Error ? error.message : "Unknown error occurred"
   });
   console.error("Error deleting connector:", error);
  }
 };

 // Empty state row component
 const EmptyStateRow = () => (
  <TableRow>
   <TableCell colSpan={5} className="text-center py-12">
    <div className="flex flex-col items-center justify-center">
     <RiInboxLine className="h-12 w-12 text-muted-foreground mb-4" />
     <h3 className="text-lg font-semibold mb-2">No connectors found</h3>
     <p className="text-sm text-muted-foreground">
      You haven't created any connectors yet. Start by adding your first connector.
     </p>
    </div>
   </TableCell>
  </TableRow>
 );

 if (loading || DelLoading) {
  return (
   <div className="flex justify-center items-center py-12">
    <Spinner />
   </div>
  );
 }

 const rows = data && data.length > 0 ? data.map((item) => {
  const selected = selection.includes(item.id);
  const date = new Date(item.created_at);

  return (
   <TableRow
    key={item.id}
    className={cx({
     "bg-[#07838F1A]": selected,
    }, "text-sm font-medium text-[#626364] hover:bg-muted/50")}
   >
    <TableCell className="text-center w-[80px]">
     <Button
      variant="ghost"
      size="sm"
      className="h-8 w-8 p-0 text-destructive hover:text-destructive hover:bg-destructive/10"
      onClick={() => del(item.id)}
      disabled={DelLoading}
     >
      <RiDeleteBin6Line className="h-4 w-4" />
     </Button>
    </TableCell>
    
    <TableCell className="text-center font-medium">{item.client}</TableCell>
    <TableCell className="text-center">{item.name}</TableCell>
    <TableCell className="text-center w-[120px] text-xs">
     {`${date.getDate().toString().padStart(2, '0')}/${(date.getMonth() + 1).toString().padStart(2, '0')}/${date.getFullYear()}`}
    </TableCell>
    <TableCell className="text-center text-muted-foreground">{item.created_by}</TableCell>
   </TableRow>
  );
 }) : [<EmptyStateRow key="empty" />];

 return (
   <ScrollArea className="h-[400px]">
    <Table>
     <TableHeader>
      <TableRow className="border-b-2">
       <TableHead className="text-center font-semibold text-sm">
        Delete
       </TableHead>
       <TableHead className="text-center font-semibold text-sm">
        Name
       </TableHead>
       <TableHead className="text-center font-semibold text-sm">
        Type
       </TableHead>
       <TableHead className="text-center font-semibold text-sm w-[120px]">
        Date Added
       </TableHead>
       <TableHead className="text-center font-semibold text-sm">
        Added by
       </TableHead>
      </TableRow>
     </TableHeader>
     <TableBody>{rows}</TableBody>
    </Table>
   </ScrollArea>
 );
}
