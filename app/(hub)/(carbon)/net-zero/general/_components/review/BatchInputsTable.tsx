import Loading from '@/components/loading';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationNext,
  PaginationPrevious,
  PaginationLink,
  PaginationEllipsis,
} from '@/components/ui/pagination';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { cn } from '@/lib/utils/cn';
import { toast } from 'sonner';
import { useEffect, useMemo, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { CiSearch } from 'react-icons/ci';
import { GoDatabase } from 'react-icons/go';
import { RiDeleteBin6Line } from 'react-icons/ri';
// import ReviewMultiselectFilter from '../ReviewMultiselectFilter';
// import ReviewBatchInputPopUp from './Partials/ReviewBatchInputPopUp';
import { ICollectedData } from '@/lib/types/carbon.types';
import ReviewSelectFilter from './review-select-filter';

const InputSource: Record<string, { bg: string; text: string; border: string }> = {
  batch: {
    bg: '#e0e2e7',
    text: '#667085',
    border: '#667085',
  },
  manual: {
    bg: '#e9dff3',
    text: '#9160C1',
    border: '#9160C1',
  },
  Connectors: {
    bg: '#d4e8fb',
    text: '#298BED',
    border: '#298BED',
  },
  'Mobile App': {
    bg: '#fbd4fb',
    text: '#E929ED',
    border: '#E929ED',
  },
  'AI-Data Driven': {
    bg: '#ced6df',
    text: '#0C3360',
    border: '#0C3360',
  },
};

const UserType: Record<string, { bg: string; text: string; border: string }> = {
  client: {
    bg: '#ccf2ee',
    text: '#00C0A9',
    border: '#00C0A9',
  },
  supplier: {
    bg: '#ffdfcd',
    text: '#FF6007',
    border: '#FF6007',
  },
};

const Status = {
  Pending: {
    bg: '#ffeecd',
    text: '#FFAB07',
  },
  Accepted: {
    bg: '#ccf2d7',
    text: '#01BD36',
  },
  Rejected: {
    bg: '#eecccc',
    text: '#AB0202',
  },
};

const BatchInputsTable = ({
  slug,
  data,
  pagination,
  isLoading,
  assetTypeAll,
  fetchData,
  getAssetTypeAll,
}: {
  slug: string;
  data: ICollectedData['datasets'];
  pagination: ICollectedData['pagination'] | null;
  isLoading: boolean;
  assetTypeAll: any[];
  fetchData: (page: number) => void;
  getAssetTypeAll: () => void;
}) => {
  // //console.log(data);
  const { t } = useTranslation();
  const hasFetched = useRef(false);
  const [selection, setSelection] = useState<number[]>([]);
  const [opened, setOpened] = useState(false);
  const [currentBatchId, setCurrentBatchId] = useState<number>();
  const [DelLoading, setDelLoading] = useState<Record<number, boolean>>({});
  const [value, setValue] = useState<string[]>([]);
  const [search, setSearch] = useState('');
  const [sortedData, setSortedData] = useState<ICollectedData['datasets']>();
  const [currentPage, setCurrentPage] = useState((pagination && pagination?.page) || 1);

  // Reset hasFetched when slug changes
  useEffect(() => {
    hasFetched.current = false;
  }, [slug]);

  // Fetch data when component mounts or page changes
  useEffect(() => {
    if (!hasFetched.current) {
      hasFetched.current = true;
      fetchData(currentPage);
      getAssetTypeAll();
    } else if (slug === 'collected-data') {
      // Only refetch for collected-data when page changes
      fetchData(currentPage);
    }
  }, [currentPage, slug]);

  const rowsPerPage = 10;
  const totalPages = pagination
    ? Math.ceil(pagination?.total / rowsPerPage)
    : Math.ceil(data.length / rowsPerPage);

  const currentData = useMemo(() => {
    return Array.isArray(data) ? data : [];
  }, [data]);
  useEffect(() => {
    let filteredData;
    if (value[0] === 'Pending') {
      filteredData = currentData.filter((item) => item.reviewState === null);
    } else if (value[0] === 'Accepted') {
      filteredData = currentData.filter((item) => item.reviewState === true);
    } else if (value[0] === 'Rejected') {
      filteredData = currentData.filter((item) => item.reviewState === false);
    } else {
      filteredData = currentData;
    }

    if (search) {
      filteredData = filteredData.filter((data) =>
        data.items.some((item) => {
          let activity = item.customFactor?.activity || {};
          let eFactors = item.customFactor?.eFactors || {};
          let uom = item.customFactor?.uom || {};

          return (
            item.companyAsset?.assetName?.toLowerCase().includes(search.toLowerCase()) ||
            Object.values(activity).some((value) =>
              value?.toString().toLowerCase().includes(search.toLowerCase()),
            ) ||
            Object.values(eFactors).some((value) =>
              value?.toString().toLowerCase().includes(search.toLowerCase()),
            ) ||
            Object.values(uom).some((value) =>
              value?.toString().toLowerCase().includes(search.toLowerCase()),
            ) ||
            item.reportingYear?.toString().includes(search)
          );
        }),
      );
    }

    setSortedData(filteredData);
  }, [value, search, currentData]);

  const [loadingApprovedBatch, setLoadingApprovedBatch] = useState<Record<number, boolean>>({});

  const handleSearchChange = (event: string) => {
    setSearch(event);
  };
  const toggleRow = (id: number) =>
    setSelection((current) =>
      current.includes(id) ? current.filter((item) => item !== id) : [...current, id],
    );
  const toggleAll = () =>
    setSelection((current) => (current.length === data.length ? [] : data.map((item) => item.id)));

  const DelToggleLoading = (id: number, value: boolean) => {
    setDelLoading((prevState) => ({
      ...prevState,
      [id]: value,
    }));
  };

  const toggleLoading = (id: number, value: boolean, type: string) => {
    if (type === 'batch') {
      setLoadingApprovedBatch((prevState) => ({
        ...prevState,
        [id]: value,
      }));
    }
  };

  const approvedRow = async (dataset: string, type: string) => {
    try {
      //   await requests.S2.post('/batch_inputs/approve_dataset', { dataset_id: dataset });
      toast.success('Approved Successfully');
      fetchData(currentPage);
    } catch (error) {
      toast.error('Failed to Approve');
      throw error;
    }
  };

  const getTableData = (page?: number) => {
    if (page) {
      fetchData(page);
    } else {
      fetchData(currentPage);
    }
  };

  const del = async (e: string, id: number) => {
    const dataset = { dataset_ids: [e] };
    //console.log(dataset);
    try {
      //   DelToggleLoading(id, true);
      //   const { data } = await requests.S2.post('/batch_inputs/delete_dataset', dataset);
      toast.success('Deleted Successfully');
      //   getTableData('batch');
      DelToggleLoading(id, false);
      //console.log(data);
    } catch (error) {
      toast.error('Failed to Delete');
      DelToggleLoading(id, false);
      //console.log(error);
    }
  };
  const rows = sortedData?.map((item, indx) => {
    const selected = selection.includes(item.id);
    let assetType: string | undefined;
    let asset: string | undefined;
    let dataSet: string | undefined;
    let evidenceKey: string[];
    let isLoadingManual: boolean | undefined;
    let evidence: Record<string, string> | undefined;
    evidence = item?.uploadFileLinks?.template;
    evidenceKey = evidence ? Object.keys(evidence) : [];
    let isEdit = false;
    item.items.forEach((items) => {
      const assets = assetTypeAll.find(
        (asset) => asset.id === items?.customFactor?.emissionSourceId,
      );
      assetType = assets?.asset;
      asset = items?.companyAsset?.assetName;
      dataSet = items?.dataset;

      isLoadingManual = loadingApprovedBatch[item.id];
    });
    return (
      <TableRow
        key={item.id}
        className={cn(
          'text-sm font-bold text-[#626364] text-center dark:text-gray-400',
          selected && 'bg-[#07838F1A]',
        )}
      >
        <TableCell>
          <div className="flex justify-center">
            <Checkbox
              checked={selection.includes(item.id)}
              onCheckedChange={() => toggleRow(item.id)}
              className="data-[state=checked]:text-white"
            />
          </div>
        </TableCell>
        <TableCell>
          <span
            className="flex justify-center items-center text-xl"
            onClick={() => {
              if (!DelLoading[item.id] && dataSet) {
                del(dataSet, item.id);
              }
            }}
          >
            {DelLoading[item?.id] ? <Loading /> : <RiDeleteBin6Line className="cursor-pointer" />}
          </span>
        </TableCell>
        <TableCell>
          <div className="w-20 block mx-auto">
            <p className="">{item.uploadedDT?.split('T')[1]?.substring(0, 5) || 'Not Found'}</p>
          </div>
        </TableCell>
        <TableCell>
          <div className="w-32 block mx-auto text-wrap">
            <p className="">{assetType || 'Not Found'}</p>
          </div>
        </TableCell>
        <TableCell>
          <div className="w-24 block mx-auto">
            <p className="">{asset || 'Not Found'}</p>
          </div>
        </TableCell>
        <TableCell className="flex justify-center">
          <div className=" text-center  ">
            <Button
              className=" bg-gray-300 hover:bg-gray-300 text-gray-700 hover:text-gray-700 
          rounded-full"
              onClick={() => {
                setOpened(true);
                setCurrentBatchId(item.id);
              }}
            >
              <GoDatabase className="me-2" /> View Data
            </Button>
          </div>
        </TableCell>
        <TableCell>
          <p
            style={{
              backgroundColor: InputSource[item.inputType]?.bg,
              border: `2px solid ${InputSource[item.inputType]?.border}`,
              color: InputSource[item.inputType]?.text,
            }}
            className={`p-2 text-nowrap rounded-3xl capitalize`}
          >
            {item.inputType}
          </p>
        </TableCell>

        <TableCell>
          <div className=" block mx-auto">
            <p
              className={`py-2 px-10 rounded-2xl`}
              style={{
                backgroundColor:
                  item.reviewState === null
                    ? Status.Pending.bg
                    : item.reviewState === true
                      ? Status.Accepted.bg
                      : item.reviewState === false
                        ? Status.Rejected.bg
                        : '',
                color:
                  item.reviewState === null
                    ? Status.Pending.text
                    : item.reviewState === true
                      ? Status.Accepted.text
                      : item.reviewState === false
                        ? Status.Rejected.text
                        : '',
              }}
            >
              {item.reviewState === null
                ? 'Pending'
                : item.reviewState === true
                  ? 'Accepted'
                  : item.reviewState === false
                    ? 'Rejected'
                    : 'Not Found'}
            </p>
          </div>
        </TableCell>
        <TableCell>
          <p
            style={{
              backgroundColor: UserType[item.userType]?.bg,
              border: `2px solid ${UserType[item.userType]?.border}`,
              color: UserType[item.userType]?.text,
            }}
            className="p-2 text-nowrap rounded-3xl "
          >
            <span className="capitalize">{item.userType}</span>
          </p>
        </TableCell>
        <TableCell>
          <div className="">
            <p className="w-full ">
              {(evidence &&
                evidenceKey?.map((item, idx) => (
                  <a
                    key={idx}
                    href={evidence[item]}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-400 p-1 rounded-md hover:bg-blue-50 underline mr-2"
                  >
                    {item}
                  </a>
                ))) ||
                'Not Found'}{' '}
            </p>
          </div>
        </TableCell>
        <TableCell>
          <Button
            className={`bg-primary text-white  hover:text-white rounded-lg 
              ${
                item?.reviewState === true
                  ? 'bg-gray-500 cursor-not-allowed bg-opacity-20'
                  : 'bg-primary hover:bg-primary'
              }`}
            disabled={item?.reviewState === true}
            onClick={() => {
              if (!isLoadingManual && dataSet) {
                toggleLoading(item.id, true, 'batch');
                approvedRow(dataSet, 'batch')
                  .then(() => {
                    toggleLoading(item.id, false, 'batch');
                  })
                  .catch(() => {
                    toggleLoading(item.id, false, 'batch');
                  });
              }
            }}
          >
            {isLoadingManual ? <Loading /> : 'Approved'}
          </Button>
        </TableCell>
      </TableRow>
    );
  });
  const changePage = (page: number) => {
    setCurrentPage(page);
    getTableData(page);
  };
  return (
    <>
      {isLoading ? (
        <Loading />
      ) : (
        <div className="bg-white mt-7 p-1 rounded-lg dark:bg-[#282828] dark:text-white overflow-hidden">
          <div className="p-2 mt-1  grid items-center  xl:justify-between px-4 bg-white xl:grid-cols-3 rounded-t-lg w-full dark:bg-[#282828] dark:text-white">
            <div className="xl:col-span-1 w-full flex justify-center xl:justify-start"></div>
            <div className="xl:col-span-2 grid items-start  justify-center grid-cols-1 lg:grid-cols-3 xl:grid-cols-4 sm:items-center w-full lg:gap-5">
              <div className="md:col-span-1 hidden xl:flex justify-center items-center m-3  p-2 rounded-lg shadow-sm ms-auto "></div>

              <div className="relative w-full col-span-2">
                <Input
                  className="w-full dark:bg-[#2d2d2d] dark:text-white dark:border-gray-700"
                  placeholder="Search by Topic Area or Assessment Question"
                  value={search}
                  onChange={(e) => handleSearchChange(e.target.value)}
                />
                <CiSearch className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              </div>
              <div className=" md:col-span-1 m-3 bg-white hover:bg-white border-2 border-[#E8E7EA] rounded-lg shadow-sm md:ms-auto mx-auto w-full">
                <ReviewSelectFilter setValue={setValue} value={value} />
              </div>
            </div>
          </div>
          <>
            {(search && sortedData?.length === 0) || (value.length && sortedData?.length === 0) ? (
              <h1 className="mt-5 text-center capitalize">Your Search is not Found</h1>
            ) : (
              <>
                <div className="w-full overflow-x-auto">
                  <Table className="p-2 bg-white shadow-lg dark:bg-[#282828] dark:text-gray-400 min-w-max">
                    <TableHeader className="border-b-2 border pb-6 bg-[#f5f4f5] dark:bg-[#282828] dark:text-gray-400 text-secondary-500 font-bold text-base text-center">
                      <TableRow>
                        <TableHead className="w-10">
                          <div className="flex justify-center">
                            <Checkbox
                              onCheckedChange={toggleAll}
                              checked={selection?.length === data?.length}
                              className="data-[state=checked]:text-white"
                            />
                          </div>
                        </TableHead>
                        <TableHead className="text-center">{t('Delete')}</TableHead>
                        <TableHead className="text-center">{t('Time Stamp')}</TableHead>
                        <TableHead className="text-center">{t('Assets Type')}</TableHead>
                        <TableHead className="text-center">{t('Assets')}</TableHead>
                        <TableHead className="text-center">{t('Uploaded Data')}</TableHead>
                        <TableHead className="text-center">{t('Input Source')}</TableHead>
                        <TableHead className="text-center">{t('Status')}</TableHead>
                        <TableHead className="text-center">{t('User Type')}</TableHead>
                        <TableHead className="text-center">{t('Evidence/Notes')}</TableHead>
                        <TableHead className="text-center">{t('Action')}</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>{rows}</TableBody>
                  </Table>
                </div>

                {/* Pagination */}
                <div className="md:flex justify-between mt-5">
                  <p
                    className="text-sm text-black dark:text-white w-full"
                    hidden={!sortedData?.length}
                  >
                    Showing data {(currentPage - 1) * rowsPerPage + 1} to{' '}
                    {Math.min(currentPage * rowsPerPage, pagination?.total || 0)} of{' '}
                    {pagination?.total || 0} entries
                  </p>
                  <Pagination
                    className={`flex justify-center mt-5 ${!sortedData?.length ? 'hidden' : ''}`}
                  >
                    <PaginationContent>
                      <PaginationItem>
                        <PaginationPrevious
                          onClick={() => pagination?.has_prev && changePage(currentPage - 1)}
                          className={
                            !pagination?.has_prev
                              ? 'pointer-events-none opacity-50'
                              : 'cursor-pointer'
                          }
                        />
                      </PaginationItem>

                      {/* Page Numbers */}
                      {totalPages && totalPages <= 7 ? (
                        // Show all pages if 7 or fewer
                        Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                          <PaginationItem key={page}>
                            <PaginationLink
                              onClick={() => changePage(page)}
                              isActive={currentPage === page}
                              className="cursor-pointer"
                            >
                              {page}
                            </PaginationLink>
                          </PaginationItem>
                        ))
                      ) : totalPages && totalPages > 7 ? (
                        // Show pages with ellipsis
                        <>
                          {currentPage <= 3 ? (
                            // Near the start
                            <>
                              {[1, 2, 3, 4].map((page) => (
                                <PaginationItem key={page}>
                                  <PaginationLink
                                    onClick={() => changePage(page)}
                                    isActive={currentPage === page}
                                    className="cursor-pointer"
                                  >
                                    {page}
                                  </PaginationLink>
                                </PaginationItem>
                              ))}
                              <PaginationItem>
                                <PaginationEllipsis />
                              </PaginationItem>
                              <PaginationItem>
                                <PaginationLink
                                  onClick={() => changePage(totalPages)}
                                  className="cursor-pointer"
                                >
                                  {totalPages}
                                </PaginationLink>
                              </PaginationItem>
                            </>
                          ) : currentPage >= totalPages - 2 ? (
                            // Near the end
                            <>
                              <PaginationItem>
                                <PaginationLink
                                  onClick={() => changePage(1)}
                                  className="cursor-pointer"
                                >
                                  1
                                </PaginationLink>
                              </PaginationItem>
                              <PaginationItem>
                                <PaginationEllipsis />
                              </PaginationItem>
                              {[totalPages - 3, totalPages - 2, totalPages - 1, totalPages].map(
                                (page) => (
                                  <PaginationItem key={page}>
                                    <PaginationLink
                                      onClick={() => changePage(page)}
                                      isActive={currentPage === page}
                                      className="cursor-pointer"
                                    >
                                      {page}
                                    </PaginationLink>
                                  </PaginationItem>
                                ),
                              )}
                            </>
                          ) : (
                            // In the middle
                            <>
                              <PaginationItem>
                                <PaginationLink
                                  onClick={() => changePage(1)}
                                  className="cursor-pointer"
                                >
                                  1
                                </PaginationLink>
                              </PaginationItem>
                              <PaginationItem>
                                <PaginationEllipsis />
                              </PaginationItem>
                              {[currentPage - 1, currentPage, currentPage + 1].map((page) => (
                                <PaginationItem key={page}>
                                  <PaginationLink
                                    onClick={() => changePage(page)}
                                    isActive={currentPage === page}
                                    className="cursor-pointer"
                                  >
                                    {page}
                                  </PaginationLink>
                                </PaginationItem>
                              ))}
                              <PaginationItem>
                                <PaginationEllipsis />
                              </PaginationItem>
                              <PaginationItem>
                                <PaginationLink
                                  onClick={() => changePage(totalPages)}
                                  className="cursor-pointer"
                                >
                                  {totalPages}
                                </PaginationLink>
                              </PaginationItem>
                            </>
                          )}
                        </>
                      ) : null}

                      <PaginationItem>
                        <PaginationNext
                          onClick={() => pagination?.has_next && changePage(currentPage + 1)}
                          className={
                            !pagination?.has_next
                              ? 'pointer-events-none opacity-50'
                              : 'cursor-pointer'
                          }
                        />
                      </PaginationItem>
                    </PaginationContent>
                  </Pagination>
                </div>
              </>
            )}
          </>
          {/* <ReviewBatchInputPopUp
            opened={opened}
            onClose={() => setOpened(false)}
            currentBatchId={currentBatchId}
            data={data}
            assetTypeAll={assetTypeAll}
            getTableData={getTableData}
          /> */}
        </div>
      )}
    </>
  );
};

export default BatchInputsTable;
