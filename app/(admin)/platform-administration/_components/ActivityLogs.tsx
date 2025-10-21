
'use client';

import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel } from '@/components/ui/select';
import { Requests } from '@/lib/api';
import dayjs from 'dayjs';
import { useEffect, useState } from 'react';

import {
    Pagination,
    PaginationContent,
    PaginationEllipsis,
    PaginationItem,
    PaginationLink,
    PaginationNext,
    PaginationPrevious,
} from '@/components/ui/pagination';
import { ScrollArea } from '@/components/ui/scroll-area';
import {
    Table,
    TableBody,
    TableCell,
    TableHeader,
    TableRow
} from '@/components/ui/table';

export default function ActivityLogs() {
    const [loading, setLoading] = useState(false);
    const [logs, setLogs] = useState([]);
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [action, setAction] = useState<string | undefined>(undefined);
    const limit = 10;

    // Transform API log to table format
    const transformLog = (log: any) => ({
        id: log.id,
        actionType: log.action || 'N/A',
        actionMessage: log.message || 'No message available',
        year: log.logged_at ? dayjs(log.logged_at).format('YYYY') : 'N/A',
        month: log.logged_at ? dayjs(log.logged_at).format('MM') : 'N/A',
        day: log.logged_at ? dayjs(log.logged_at).format('DD') : 'N/A',
        createdAt: log.logged_at || null,
        user: log.user || { name: 'N/A' },
        entity: log.entity || 'N/A',
    });

    const fetchLogs = async (page = 1) => {
        setLoading(true);
        try {
            const response = await Requests.Auth.getLogs(page, limit, action);
            if (response.success) {
                const logsData = Array.isArray(response.data.logs)
                    ? response.data.logs.map(transformLog)
                    : [];
                setLogs(logsData);
                setTotalPages(response.data.pagination?.total_pages || 1);
            }
        } catch (error) {
            console.error('Error fetching logs:', error);
            // showNotification({
            //     message: 'Failed to fetch logs',
            //     color: 'red',
            // });
            setLogs([]);
            setTotalPages(1);
        } finally {
            setLoading(false);
        }
    };


    // Handle page change
    const handlePageChange = (page: number) => {
        setCurrentPage(page);
        fetchLogs(page);
    };


    // Fetch initial data on component mount
    useEffect(() => {
        fetchLogs(1);
    }, []);


    return (
        <>
            <div className="flex flex-col md:flex-row items-center justify-between mb-4 px-5">
                <Select
                    // placeholder="Filter by log type"
                    value={action}
                    onValueChange={(value) => setAction(value)}
                >
                    <SelectContent>
                        <SelectGroup>
                            <SelectLabel>Filter by log type</SelectLabel>
                            <SelectItem value="create">Create</SelectItem>
                            <SelectItem value="update">Update</SelectItem>
                            <SelectItem value="activate">Activate</SelectItem>
                            <SelectItem value="deactivate">Deactivate</SelectItem>
                            <SelectItem value="delete">Delete</SelectItem>
                        </SelectGroup>
                    </SelectContent>
                </Select>
                <button
                    className="bg-primary text-white px-4 py-2 rounded mt-2 hover:bg-primary-hover"
                    onClick={() => {
                        setCurrentPage(1);
                        fetchLogs(1);
                    }}
                >
                    Filter Logs
                </button>
            </div>
            {loading ? (
                <div className="flex justify-center mt-5">
                    <div className='animate-spin rounded-full h-3 w-3 border-b-2 border-primary' />
                </div>
            ) : (
                <SuperAdminLogsTable
                    data={logs}
                    currentPage={currentPage}
                    totalPages={totalPages}
                    onPageChange={handlePageChange}
                    limit={limit}
                />
            )}
        </>
    );
}


const SuperAdminLogsTable = ({ data, currentPage, totalPages, onPageChange, limit }: any) => {

    const rows = (Array.isArray(data) ? data : []).map((item, idx) => {
        const utcDate = item.createdAt ? new Date(item.createdAt) : null;
        const localTime = utcDate
            ? utcDate.toLocaleTimeString(undefined, {
                hour: '2-digit',
                minute: '2-digit',
                hour12: true,
            })
            : 'N/A';

        return (
            <TableRow key={item.id || idx}>
                <TableCell className="text-center">
                    <div className="flex items-center justify-center text-nowrap">
                        {item.year}-{item.month}-{item.day}
                    </div>
                </TableCell>
                <TableCell className="text-center">
                    <div className="flex items-center justify-center text-nowrap">
                        {localTime}
                    </div>
                </TableCell>
                <TableCell className="text-start">
                    <div className="flex items-center justify-start">
                        {item.actionMessage
                            ? item.actionMessage.replace(/\[([^\]:]*:)*([^\]]*)\]/g, '$2')
                                .replace(/[:-]+/g, '')
                                .replace(/\s+/g, ' ')
                                .trim()
                            : 'No message available'}
                    </div>
                </TableCell>
                <TableCell className="text-start">
                    <div className="flex items-center justify-start text-nowrap">
                        {item.actionType || 'N/A'}
                    </div>
                </TableCell>
            </TableRow>
        );
    });

    return (
        <div className="my-8 dark:bg-[#282828] dark:text-white">
            <ScrollArea>
                <Table className='min-w-[800px]' >
                    <TableHeader className="pb-6 text-base font-bold text-center border-b-2 border-primary text-primary">
                        <TableRow>
                            <TableCell className="text-center">Date</TableCell>
                            <TableCell className="text-center">Time</TableCell>
                            <TableCell className="text-start">Logs Action</TableCell>
                            <TableCell className="text-start">Action Type</TableCell>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {rows.length > 0 ? (
                            rows
                        ) : (
                            <TableRow>
                                <TableCell colSpan={4} className="text-center">
                                    No logs found
                                </TableCell>
                            </TableRow>
                        )}
                    </TableBody>
                </Table>
            </ScrollArea>
            {rows.length > 0 && (
                <div className="w-full mt-5 dark:bg-[#282828] dark:text-white">
                    <Pagination
                        color="#00c0a9"
                    >
                        <PaginationContent>
                            <PaginationItem>
                                <PaginationPrevious onClick={() => onPageChange(currentPage - 1)} />
                            </PaginationItem>
                            <PaginationItem>
                                <PaginationLink onClick={() => onPageChange(currentPage + 1)}>{currentPage}</PaginationLink>
                            </PaginationItem>
                            <PaginationItem>
                                <PaginationLink onClick={() => onPageChange(currentPage + 1)}>{currentPage + 1}</PaginationLink>
                            </PaginationItem>
                            <PaginationItem>
                                <PaginationLink onClick={() => onPageChange(currentPage + 1)}>{currentPage + 2}</PaginationLink>
                            </PaginationItem>
                            <PaginationItem>
                                <PaginationEllipsis />
                            </PaginationItem>
                            <PaginationItem>
                                <PaginationNext onClick={() => onPageChange(currentPage + 1)} />
                            </PaginationItem>
                        </PaginationContent>

                    </Pagination>
                </div>
            )}
        </div>
    );
};