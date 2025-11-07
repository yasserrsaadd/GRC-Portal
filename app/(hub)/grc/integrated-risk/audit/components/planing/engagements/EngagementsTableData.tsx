import TableActions from "@/components/auditSystem/tableactions/tableactions";
import { Button } from "@/components/common";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Spinner } from "@/components/ui/spinner";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { useAlert } from "@/context/alert-context";
import Requests from "@/lib/api";
import { ArrowLeft, ArrowRight, Copy, Edit, Eye, Trash } from "lucide-react";
import { useEffect, useState } from "react";


import useToggleStore from "@/store/sharedStore";

const EngagementsTableData = () => {
    const { isToggled } = useToggleStore();
    const { addAlert } = useAlert()


    const [data, setData] = useState<any[]>([]);
    const [loading, setLoading] = useState(false);


    const PAGE_SIZE = 7;


    // Cursor-based pagination state
    const [currentCursor, setCurrentCursor] = useState<string | null>(null);
    const [nextCursor, setNextCursor] = useState<string | null>(null);
    const [previousCursors, setPreviousCursors] = useState<string[]>([]);

    
    const [dialogType, setDialogType] = useState(''); // 'view' | 'edit' | 'duplicate' | 'delete'
    const [showNewDialog, setShowNewDialog] = useState(false);

    
    const [engagementData, setEngagementData] = useState<any>(null);


    // You may want to get these from props, context, or upper scope as in the prompt
    const plandId = ""; // Replace or supply as needed

    const fetchData = async (cursor: string | null = null) => {
        try {
            setLoading(true);
            const res = await Requests.Audit.generalGet(
                `engagements?plan_id=${plandId}&limit=${PAGE_SIZE}${cursor ? `&cursor=${cursor}` : ""}`
            );

            setData(res.engagements || []);
            setNextCursor(res.pagination?.next_cursor || null);

        } catch (err: any) {
            // addAlert?.({
            //     type: 'error',
            //     title: 'Error',
            //     description: 'An error occurred while fetching engagements. Please try again.',
            // });
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData(currentCursor);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [currentCursor, isToggled]);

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

    const handleOpenDialog = (type: string, ang: any) => {
        setEngagementData(ang);
        setDialogType(type);
        setShowNewDialog(true);
    }

    const hasPrevious = previousCursors.length > 0;
    const hasNext = nextCursor !== null;

    return (
        <>
            <Dialog open={showNewDialog} onOpenChange={setShowNewDialog}>
                <DialogContent className="bg-bg-light">
                    <DialogHeader>
                        <DialogTitle>
                            {dialogType === 'view' && 'Engagement Details'}
                            {dialogType === 'edit' && 'Edit Engagement'}
                            {dialogType === 'duplicate' && 'Duplicate Engagement'}
                            {dialogType === 'delete' && 'Delete Engagement'}
                        </DialogTitle>
                        <DialogDescription>
                            {
                                dialogType === 'duplicate' &&
                                <>Are you sure you want to duplicate the engagement <b>{engagementData?.name}</b>?</>
                            }
                        </DialogDescription>
                    </DialogHeader>
                    <DialogFooter>
                        {dialogType === 'duplicate' &&
                            <>
                                <Button className="bg-success-muted hover:bg-success text-white">
                                    Duplicate Engagement
                                </Button>
                            </>
                        }

                        {dialogType === 'delete' && (
                            <>
                                <Button className="bg-danger hover:bg-danger-hover text-white">
                                    Delete Engagement
                                </Button>
                            </>
                        )}



                        <DialogClose asChild>
                            <Button className="bg-bg-5">Cancel</Button>
                        </DialogClose>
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
                                    eng.priority === 'Critical' ? 'bg-danger text-white' :
                                        eng.priority === 'High' ? 'bg-info text-white' :
                                            eng.priority === 'Medium' ? 'bg-warning text-black' :
                                                'bg-success text-white'
                                }>
                                    {eng.priority}
                                </Badge>
                            </TableCell>
                            <TableCell>{eng?.owner?.name}</TableCell>
                            <TableCell>{eng.hours}</TableCell>
                            <TableCell>{eng.priority}</TableCell>
                            <TableCell>{eng.lead}</TableCell>
                            <TableCell>{eng.status}</TableCell>
                            <TableCell >
                                <TableActions
                                    actions={[
                                        {
                                            label: <><Eye /> View Details</>,
                                            onClick: () => {
                                                window.location.href = `/grc/integrated-risk/audit/update-view-engagements/${eng.id}?type=view`;
                                            }
                                        },
                                        {
                                            label: <><Edit className="text-primary" /> Edit</>,
                                            onClick: () => {
                                                window.location.href = `/grc/integrated-risk/audit/update-view-engagements/${eng.id}?type=edit`;
                                            }
                                        },
                                        {
                                            label: <><Copy className="text-text-muted" /> Duplicate</>,
                                            onClick: () => handleOpenDialog('duplicate', eng)
                                        },
                                        {
                                            label: <><Trash className="text-danger" /> Delete</>,
                                            onClick: () => handleOpenDialog('delete', eng)
                                        },
                                    ]}
                                />
                            </TableCell>
                        </TableRow>
                    ))}
                    {data.length === 0 && (
                        <TableRow>
                            <TableCell colSpan={12} className="py-10 text-center text-sm">
                                No engagements found.
                             </TableCell>
                        </TableRow>
                    )}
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

                    </Button>

                    <span className="px-4 py-2 text-sm font-medium">
                        Page {previousCursors.length + 1}
                    </span>

                    <Button
                        onClick={handleNext}
                        disabled={!hasNext || loading}
                        className={`${loading ? 'cursor-not-allowed bg-text-muted' : ''} hover:bg-primary/30 bg-primary/10 flex items-center gap-1 px-3 py-2 text-sm border border-border-muted text-primary`}
                    >
                        Next
                        <ArrowRight size={15} />
                    </Button>
                    {loading && <Spinner />}
                </div>

                <div className="text-sm">
                    Showing {data.length} items
                </div>
            </div>
        </>
    )
}

export default EngagementsTableData