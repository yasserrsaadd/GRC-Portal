import TableActions from "@/components/auditSystem/tableactions/tableactions";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { useAlert } from "@/context/alert-context";
import Requests from "@/lib/api";


  

import { Button } from "@/components/common";
import { Spinner } from "@/components/ui/spinner";
import useToggleStore from "@/store/sharedStore";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useEffect, useState } from "react";

const EngagementsTableData = () => {
  const { isToggled } = useToggleStore();


    const { addAlert } = useAlert()
    const [data, setData] = useState<any[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const PAGE_SIZE = 7;
    
    // Cursor-based pagination state
    const [currentCursor, setCurrentCursor] = useState<string | null>(null);
    const [nextCursor, setNextCursor] = useState<string | null>(null);
    const [previousCursors, setPreviousCursors] = useState<string[]>([]);

    const [showNewDialog, setShowNewDialog] = useState(false);

    // You may want to get these from props, context, or upper scope as in the prompt
    const plandId = ""; // Replace or supply as needed
    
    const fetchData = async (cursor: string | null = null) => {
        try {
            setError(null);
            setLoading(true);
            const res = await Requests.Audit.generalGet(
                `engagements?plan_id=${plandId}&limit=${PAGE_SIZE}${cursor ? `&cursor=${cursor}` : ""}`
            );

            setData(res.engagements || []);
            setNextCursor(res.pagination?.next_cursor || null);
            
        } catch (err: any) {
            console.error("Error fetching engagements:", err);
            setError(err.response?.data?.message || "Failed to fetch data");
            addAlert?.({
                type: 'error',
                title: 'Error',
                description: 'An error occurred while fetching engagements. Please try again.',
            });
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData(currentCursor);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [currentCursor,isToggled]);

    const handleNext = () => {
        if (nextCursor) {
            setPreviousCursors(prev => [...prev, currentCursor || '']);
            setCurrentCursor(nextCursor);
        }
    };

    const handlePrevious = () => {
        if (previousCursors.length > 0) {
            const newPreviousCursors = [...previousCursors];
            const previousCursor = newPreviousCursors.pop();
            setPreviousCursors(newPreviousCursors);
            setCurrentCursor(previousCursor || null);
        }
    };

    const hasPrevious = previousCursors.length > 0;
    const hasNext = nextCursor !== null;

    return (
        <>
            <Dialog open={showNewDialog} onOpenChange={setShowNewDialog}>
                <DialogContent className="sm:max-w-[425px]">
                    <DialogHeader>
                        <DialogTitle>Create New File</DialogTitle>
                        <DialogDescription>
                            Provide a name for your new file. Click create when you&apos;re
                            done.
                        </DialogDescription>
                    </DialogHeader>
                    <DialogFooter>
                        <DialogClose asChild>
                            <Button>Cancel</Button>
                        </DialogClose>
                        <Button type="submit">Create</Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
            
            {loading && <Spinner />}
            
            <Table>
                <TableHeader className="sticky top-0 ">
                    <TableRow className="bg-bg-4">
                        <TableHead>Year</TableHead>
                        <TableHead>Quarter</TableHead>
                        <TableHead>Engagement</TableHead>
                        <TableHead>Risk</TableHead>
                        <TableHead>Owner</TableHead>
                        <TableHead>Hours</TableHead>
                        <TableHead>Priority</TableHead>
                        <TableHead>Lead</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Actions</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {data && data?.map(eng => (
                        <TableRow key={eng.id}>
                            <TableCell>{eng.year}</TableCell>
                            <TableCell>{eng.quarter}</TableCell>
                            <TableCell>{eng.title}</TableCell>
                            <TableCell>
                                <Badge className={
                                    eng.risk === 'Critical' ? 'bg-rose-600 text-white' :
                                        eng.risk === 'High' ? 'bg-red-500 text-white' :
                                            eng.risk === 'Medium' ? 'bg-amber-400 text-black' :
                                                'bg-green-500 text-white'
                                }>
                                    {eng.risk}
                                </Badge>
                            </TableCell>
                            <TableCell>{eng?.owner?.name}</TableCell>
                            <TableCell>{eng.hours}</TableCell>
                            <TableCell>{eng.priority}</TableCell>
                            <TableCell>{eng.lead}</TableCell>
                            <TableCell>{eng.status}</TableCell>
                            <TableCell className="">
                                <TableActions
                                    actions={[{ label: "view", onClick: () => setShowNewDialog(true) },]}
                                />
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>

            {/* Custom Cursor-based Pagination */}
            <div className="flex items-center justify-between px-4 py-3 border-t">
                <div className="flex items-center gap-2">
                    <Button
                        onClick={handlePrevious}
                        disabled={!hasPrevious}
                        className={`flex items-center gap-1 px-3 py-2 text-sm border border-border-muted ${!hasPrevious ? 'bg-bg-5 cursor-not-allowed' : 'bg-bg-5 cursor-pointer'}`}
                    >
                        <ArrowLeft size={15} />
                        Previous
                        {loading && <Spinner />}

                    </Button>
                    
                    <span className="px-4 py-2 text-sm font-medium">
                        Page {previousCursors.length + 1}
                    </span>
                    
                    <Button
                        onClick={handleNext}
                        disabled={!hasNext}
                        className="hover:bg-primary/30 bg-primary/10 flex items-center gap-1 px-3 py-2 text-sm border border-border-muted text-primary"
                    >
                        Next
                        <ArrowRight size={15}/>
                        {loading && <Spinner />}
                    </Button>
                </div>
                
                <div className="text-sm text-gray-600">
                    Showing {data.length} items
                </div>
            </div>
        </>
    )
}

export default EngagementsTableData