import TableActions from "@/components/auditSystem/tableactions/tableactions";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Spinner } from "@/components/ui/spinner";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { useAlert } from "@/context/alert-context";
import Requests from "@/lib/api";
import { ArrowLeft, ArrowRight, Edit, Eye, Trash } from "lucide-react";
import { useEffect, useState } from "react";


import { Button } from "@/components/ui/button";
import { Owner } from "@/lib/types/auditplanning.types";
import useToggleStore from "@/store/sharedStore";

const EngagementsTableData = () => {
    const { isToggled,toggle } = useToggleStore();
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


    const deleteEngagement = async ()=> {
        try {
            setLoading(true);
            const res = await Requests.Audit.generalDelete(
                `engagements/`,engagementData.id
            );
            console.log("🚀 ~ deleteEngagement ~ res:", res)
            toggle()
            if(res){
                addAlert?.({
                    type: 'success',
                    title: 'Success',
                    description: 'Engagement deleted successfully.',
                });
                setShowNewDialog(false);
            }else{

                addAlert?.({
                    type: 'error',
                    title: 'Error',
                    description: 'Failed to delete engagement. Please try again.',
                });
            }

        } catch (err: any) {
            // addAlert?.({
            //     type: 'error',
            //     title: 'Error',
            //     description: 'An error occurred while fetching engagements. Please try again.',
            // });
        } finally {
            setLoading(false);
        }
    }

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
                                <Button  className="bg-success-muted hover:bg-success text-white">
                                    Duplicate Engagement
                                </Button>
                            </>
                        }

                        {dialogType === 'delete' && (
                            <>
                                <Button 
                                onClick={deleteEngagement}
                                disabled={loading} 
                                className={`${!loading ? 'bg-danger hover:bg-danger-hover':'bg-danger-muted'}  text-white`}>
                                     {loading ? <Spinner /> : 'Delete Engagement'}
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
                        <TableHead>Period</TableHead>
                        <TableHead>Engagement</TableHead>
                        <TableHead>Risk</TableHead>
                        <TableHead>Owners</TableHead>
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
                            <TableCell>{eng.period}</TableCell>
                            <TableCell>{eng.name}</TableCell>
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
                            <TableCell className="grid grid-cols-1 gap-2 py-4">
                                {eng?.owners?.map((o:Owner)=> <span key={o.id} className="rounded-xl text-center w-full inline-block p-1 bg-bg-3 shadow-sm">{o.name} </span>) || '-'}</TableCell>
                            <TableCell>{eng.actual_hours}</TableCell>
                            <TableCell>{eng.priority}</TableCell>
                            <TableCell>
                                <span className="bg-bg-3 shadow-sm p-1 px-2 w-full block text-center rounded-xl">

                                {eng?.auditor?.name || '-'}
                                </span>
                                </TableCell>
                            <TableCell>{eng.status}</TableCell>
                            <TableCell >
                                <TableActions
                                    actions={[
                                        {
                                            label: <><Eye className="text-muted-foreground"/> View Details</>,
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
                                        // {
                                        //     label: <><Copy className="text-text-muted" /> Duplicate</>,
                                        //     onClick: () => handleOpenDialog('duplicate', eng)
                                        // },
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