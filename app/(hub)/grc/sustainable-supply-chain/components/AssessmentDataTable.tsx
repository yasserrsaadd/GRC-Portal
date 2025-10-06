import React, { useEffect, useState } from 'react'
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"
import { NEXT_PUBLIC_API_KEY, NEXT_PUBLIC_API_TOKEN } from './InternalForm';
import axios from 'axios';
import Link from 'next/link';
import { FaRegEdit } from 'react-icons/fa';
import { IoEyeOutline } from 'react-icons/io5';
import { CiShare2 } from 'react-icons/ci';



const AssessmentDataTable = ({refetch}:{refetch: boolean}) => {
    const [loading, setLoading] = useState(false);
    const [assessmentData, setAssessmentData] = useState<any[]>([]);
    // const [assessmentOverView, setAssessmentOverView] = useState<any>(null);
    const getAssessmentData = async () => {
        try {
          setLoading(true);
          const response = await axios.get(`${NEXT_PUBLIC_API_KEY}/assessments`,
            {
                headers: { Authorization: `Bearer ${NEXT_PUBLIC_API_TOKEN}` }
              }
          );
          setAssessmentData(response.data.assessments);
          // setAssessmentOverView(response.data.overview);
        } catch (error) {
        console.log("🚀 ~ getAssessmentData ~ error:", error)
        // Show an alert if fetching assessment data fails
        alert("Failed to fetch assessment data. Please try again later.");
        } finally {
          setLoading(false);
        }
      };
      useEffect(() => {
        getAssessmentData();
      }, [refetch]);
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
                   
                    {assessmentData && assessmentData.length > 0 ? (
                      assessmentData.map((ass: any) => (
                        <TableRow key={ass.id}>
                          <TableCell className="text-left">
                            {ass.supplier?.name}
                          </TableCell>
                          <TableCell className="text-left">
                            {ass.type}
                          </TableCell>
                          <TableCell className="text-left">
                            {/* <DynamicBadges text={ass.status} /> */}
                            <span>
                                {ass.status}
                            </span>
                          </TableCell>
                          <TableCell className="text-left">
                            {/* <DynamicBadges text={typeof ass.score === "number" ? ass.score : 0} /> */}
                          <span>
                            {typeof ass.score === "number" ? ass.score : 0}
                          </span>
                          </TableCell>
                          <TableCell className="text-left">
                            {/* <Progress value={typeof ass.progress === "number" ? ass.progress : 0} /> */}
                          <span>
                            {typeof ass.progress === "number" ? `${ass.progress}%` : "0%"}
                          </span>
                          </TableCell>
                          <TableCell className="text-left">
                            <div className="flex items-center gap-4">
                              {ass.type !== 'Internal' && (
                                <button 
                                // onClick={() => handleCopyLink(ass.id)}
                                >
                                  <CiShare2 size={22} />
                                </button>
                              )}
                              <Link href={`/grc/sustainable-supply-chain/assessment/${ass.id}`}>
                                <FaRegEdit
                                  size={22}
                                  className="hover:text-primary"
                                />
                              </Link>
                              <Link
                                href={`/grc/sustainable-supply-chain/assessment-result/${ass.id}?assessmentType=internal`}
                              >
                                <IoEyeOutline
                                  size={27}
                                  className="hover:text-primary hover:border-2 p-1 rounded-2xl hover:border-primary"
                                />
                              </Link>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))
                    ) : (
                      <TableRow>
                        <TableCell colSpan={6} className="text-center text-gray-400">
                          No assessment data found.
                        </TableCell>
                      </TableRow>
                    )}
                </TableBody>
            </Table>
        </div>
    )
}

export default AssessmentDataTable