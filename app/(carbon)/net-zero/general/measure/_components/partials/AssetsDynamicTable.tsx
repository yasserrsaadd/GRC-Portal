// "use client";

// import { useEffect, useMemo, useState } from "react";

// import { Input } from "@/components/ui/input"; 
// import {
//   Table,
//   TableBody,
//   TableCell,
//   TableHead,
//   TableHeader,
//   TableRow,
// } from "@/components/ui/table"; 
// import { ScrollArea } from "@/components/ui/scroll-area"; 
// import {
//   Pagination,
//   PaginationContent,
//   PaginationItem,
//   PaginationNext,
//   PaginationPrevious,
// } from "@/components/ui/pagination"; 

// import { CiSearch } from "react-icons/ci";
// import { FaChevronLeft, FaQuestionCircle } from "react-icons/fa";
// import { useTranslation } from "react-i18next";
// import { useNetZeroStore } from "@/lib/stores/netZeroStore";
// import { formatNumber } from "@/lib/utils/formatNumber";
// import { Spinner } from "@/components/ui/spinner";



// export default function AssetsDynamicTable() {
//   const navigate = useNavigate();
//   const { t } = useTranslation();

//   const searchParams = new URLSearchParams(window.location.search);
//   const type = searchParams.get('type');
//   const value = searchParams.get('value');
//   const total_emission = searchParams.get('total_emission');

//   const { emissionDetails, loading, fetchEmissionDetails } = useNetZeroStore();

//   const [search, setSearch] = useState("");
//   const [currentPage, setCurrentPage] = useState(1);
//   const rowsPerPage = 10;
//   const [elementsReady, setElementsReady] = useState(false);

//   useEffect(() => {
//     if (type && value) {
//       fetchEmissionDetails(type, value);
//     }
//   }, [type, value, fetchEmissionDetails]);

//   const totalPages = Math.ceil(emissionDetails.length / rowsPerPage);

//   const currentData = useMemo(() => {
//     return emissionDetails.slice(
//       (currentPage - 1) * rowsPerPage,
//       currentPage * rowsPerPage
//     );
//   }, [emissionDetails, currentPage]);

//   const filteredData = useMemo(() => {
//     if (!search) return currentData;
//     return currentData.filter((item) => {
//       const { company_asset, custom_factor, item: emissionItem } = item;
//       return (
//         company_asset?.assetName?.toLowerCase().includes(search.toLowerCase()) ||
//         Object.values(custom_factor?.activity || {}).some((val) =>
//           val.toString().toLowerCase().includes(search.toLowerCase())
//         ) ||
//         Object.values(custom_factor?.eFactors || {}).some((val) =>
//           val.toString().toLowerCase().includes(search.toLowerCase())
//         ) ||
//         Object.values(custom_factor?.uom || {}).some((val) =>
//           val.toString().toLowerCase().includes(search.toLowerCase())
//         ) ||
//         emissionItem?.reportingYear?.toString().includes(search)
//       );
//     });
//   }, [search, currentData]);

//   const rows = filteredData.map((item, i) => (
//     <TableRow key={i} className="text-sm font-bold text-[#626364] text-center dark:bg-[#282828] dark:text-gray-400">
//       <TableCell>{item.item.fromDate}</TableCell>
//       <TableCell>{item.item.toDate}</TableCell>
//       <TableCell>
//         {formatNumber(item?.item?.calculatedCarbonFactors?.Total_Emissions || 0)}
//       </TableCell>
//       <TableCell>
//         {Object.values(item?.custom_factor?.activity || {}).map((val, idx) => (
//           <p key={idx} className="mt-2">
//             {val}
//           </p>
//         ))}
//       </TableCell>
//       <TableCell>
//         {Object.values(item?.custom_factor?.eFactors || {}).map((val, idx) => (
//           <p key={idx} className="mt-2">
//             {val}
//           </p>
//         ))}
//       </TableCell>
//       <TableCell>
//         {Object.values(item?.custom_factor?.uom || {}).map((val, idx) => (
//           <p key={idx} className="mt-2">
//             {val}
//           </p>
//         ))}
//       </TableCell>
//       <TableCell>
//         {Object.values(item?.item?.quantity || {}).map((val, idx, arr) => (
//           <p key={idx} className="mt-2">
//             {val}
//             {idx !== arr.length - 1 && ","}
//           </p>
//         ))}
//       </TableCell>
//       <TableCell>{item?.item?.reportingYear}</TableCell>
//     </TableRow>
//   ));

//   const activeTab = "Assets"; 

//   const getGuideSteps = () => [
//     {
//       element: ".A-dynamic-table",
//       popover: { /*...*/ },
//     },
//     {
//       element: ".A-dynamic-table-search",
//       popover: { /*...*/ },
//     },
//   ];

//   const checkElementsExist = () => { /*...*/ };
//   useEffect(() => { /*...*/ }, [activeTab, elementsReady]);
//   const startGuide = () => { /*...*/ };
//   useEffect(() => { /*...*/ }, [activeTab, elementsReady]);


//   return (
//     <S2Layout navbarTitle={"Measure"}>
//       {loading ? (
//         <Spinner />
//       ) : (
//         <>
//           <div
//             onClick={startGuide}
//             style={{ /*...*/ }}
//           >
//           </div>
//           <div className="flex justify-between items-center ">
//             <h1 className="font-medium text-3xl font-inter flex items-center">
//               <span
//                 className="text-base p-2 border-2 border-primary rounded-lg me-1 bg-[#E6F3F4] cursor-pointer"
//                 onClick={() => navigate(-1)}
//               >
//                 <FaChevronLeft className="text-primary" />
//               </span>
//               Assets
//             </h1>
//             <p className="p-2 bg-white rounded-lg font-medium text-base dark:bg-[#282828] dark:text-white">
//               Total Emission:{" "}
//               <span className="text-primary font-bold">
//                 {formatNumber(Number(total_emission))}
//               </span>
//               <small>(T CO₂e)</small>
//             </p>
//           </div>
//           <div className="bg-white dark:bg-[#282828] dark:text-white mt-7 p-1 rounded-lg overflow-hidden">
//             <div className="p-2 mt-1 grid items-center xl:justify-between px-4 bg-white xl:grid-cols-3 rounded-t-lg w-full dark:bg-[#282828] dark:text-white">
//               <h1 className="font-bold text-lg text-black dark:text-white xl:col-span-1 text-center xl:text-left A-dynamic-table">
//                 {t("Recent upload Measure data")}
//               </h1>

//               <div className="relative w-full xl:col-span-2 A-dynamic-table-search">
//                 <CiSearch className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
//                 <Input
//                   placeholder="Search..."
//                   value={search}
//                   onChange={(e) => setSearch(e.target.value)}
//                   className="pl-10 dark:bg-[#2d2d2d] dark:text-white dark:border-gray-700" 
//                 />
//               </div>
//             </div>
//             {filteredData.length === 0 ? (
//               <h1 className="mt-5 text-center">Your Search is not Found</h1>
//             ) : (
//               <>
//                 <ScrollArea>
//                   <Table>
//                     <TableHeader className="bg-[#f5f4f5] text-secondary-500 font-bold text-base text-center dark:bg-[#282828] dark:text-gray-400 ">
//                       <TableRow>
//                         <TableHead className="text-center">From</TableHead>
//                         <TableHead className="text-center">To</TableHead>
//                         <TableHead className="text-center">
//                           Total Emissions
//                         </TableHead>
//                         <TableHead className="text-center">Activity</TableHead>
//                         <TableHead className="text-center">eFactors</TableHead>
//                         <TableHead className="text-center">UOM</TableHead>
//                         <TableHead className="text-center">Quantity</TableHead>
//                         <TableHead className="text-center">
//                           Reporting Year
//                         </TableHead>
//                       </TableRow>
//                     </TableHeader>
//                     <TableBody>{rows}</TableBody>
//                   </Table>
//                 </ScrollArea>
//                 <div className="md:flex justify-between items-center mt-5">
//                   <p
//                     className="text-sm text-black dark:text-white "
//                     hidden={!emissionDetails?.length}
//                   >
//                     {t("showingData", {
//                       start: (currentPage - 1) * rowsPerPage + 1,
//                       end: Math.min(
//                         currentPage * rowsPerPage,
//                         emissionDetails?.length
//                       ),
//                       total: emissionDetails?.length,
//                     })}
//                   </p>

//                   <Pagination
//                     className={`flex justify-center mt-5 gap-0 md:mt-0 ${!emissionDetails?.length && "hidden"
//                       }`}
//                   >
//                     <PaginationContent>
//                       <PaginationItem>
//                         <PaginationPrevious
//                           href="#"
//                           onClick={(e) => {
//                             e.preventDefault();
//                             setCurrentPage((prev) => Math.max(prev - 1, 1));
//                           }}
//                           aria-disabled={currentPage === 1}
//                           tabIndex={currentPage === 1 ? -1 : undefined}
//                           className={
//                             currentPage === 1
//                               ? "pointer-events-none opacity-50"
//                               : undefined
//                           }
//                         />
//                       </PaginationItem>
                      
//                       <PaginationItem>
//                         <span className="text-sm font-medium px-4">
//                           Page {currentPage} of {totalPages}
//                         </span>
//                       </PaginationItem>

//                       <PaginationItem>
//                         <PaginationNext
//                           href="#"
//                           onClick={(e) => {
//                             e.preventDefault();
//                             setCurrentPage((prev) =>
//                               Math.min(prev + 1, totalPages)
//                             );
//                           }}
//                           aria-disabled={currentPage === totalPages}
//                           tabIndex={currentPage === totalPages ? -1 : undefined}
//                           className={
//                             currentPage === totalPages
//                               ? "pointer-events-none opacity-50"
//                               : undefined
//                           }
//                         />
//                       </PaginationItem>
//                     </PaginationContent>
//                   </Pagination>

//                 </div>
//               </>
//             )}
//           </div>
//         </>
//       )}
//     </S2Layout>
//   );
// }