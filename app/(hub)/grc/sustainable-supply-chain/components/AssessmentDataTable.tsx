import React from 'react'
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"

const AssessmentDataTable = () => {
    return (
        <div className='border-2 p-2 mx-2 my-5 rounded-xl'>
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead className="text-left text-gray-800 dark:text-white">
                            Supplier Name
                        </TableHead>
                        <TableHead className="text-left text-gray-800 dark:text-white">
                            Type
                        </TableHead>
                        <TableHead className="text-left text-gray-800 dark:text-white">
                            Status
                        </TableHead>
                        <TableHead className="text-left text-gray-800 dark:text-white">
                            Score
                        </TableHead>
                        <TableHead className="text-left text-gray-800 dark:text-white">
                            Progress
                        </TableHead>
                        <TableHead className="text-left text-gray-800 dark:text-white">
                            Actions
                        </TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    <TableRow>
                        <TableCell className="font-medium text-left">Supplier Name</TableCell>
                        <TableCell className="text-left">Type</TableCell>
                        <TableCell className="text-left">Status</TableCell>
                        <TableCell className="text-left">Score</TableCell>
                        <TableCell className="text-left">Progress</TableCell>
                        <TableCell className="text-left">Actions</TableCell>
                    </TableRow>
                </TableBody>
            </Table>
        </div>
    )
}

export default AssessmentDataTable