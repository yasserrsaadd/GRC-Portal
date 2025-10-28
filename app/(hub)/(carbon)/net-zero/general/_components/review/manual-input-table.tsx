import { formatNumber } from '@/Utils/helpers-functions';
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
import { FaEdit } from 'react-icons/fa';
import { RiDeleteBin6Line } from 'react-icons/ri';
import { formateTextFunction } from '@/Utils/helpers-functions';
import Loading from '@/components/loading';
import Requests from '@/lib/api';
import ReviewSelectFilter from './review-select-filter';
import { ICollectedData } from '@/lib/types/carbon.types';
import EditReviewManualInput from './edit-review-manual-input';
import { useEmissionsReviewStore } from '@/lib/stores/emissionsReviewStore';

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
    // border: "#00C0A9",
  },
  Accepted: {
    bg: '#ccf2d7',
    text: '#01BD36',
    // border: "#FF6007",
  },
  Rejected: {
    bg: '#eecccc',
    text: '#AB0202',
    // border: "#FF6007",
  },
};

const ManualInputTable = ({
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
  fetchData: ((page: number) => void) | (() => void);
  getAssetTypeAll: () => void;
}) => {
  const { t } = useTranslation();
  const hasFetched = useRef(false);
  const [value, setValue] = useState<string[]>([]);

  // Reset to page 1 when filter changes for anomaly
  useEffect(() => {
    if (slug === 'anomaly') {
      setCurrentPage(1);
    }
  }, [value, slug]);
  const [selectedRow, setSelectedRow] = useState<string | undefined>(undefined);
  const [selectedItemsId, setSelectedItems] = useState<number | undefined>(undefined);
  const [search, setSearch] = useState<string>('');
  const [sortedData, setSortedData] = useState<any[]>([]);
  const [filteredDataCount, setFilteredDataCount] = useState<number>(0);
  const [DelLoading, setDelLoading] = useState<Record<string, boolean>>({});
  const [selection, setSelection] = useState<string[]>([]);
  const [opened, setOpened] = useState(false);
  const open = () => setOpened(true);
  const close = () => setOpened(false);
  // const [loadingTable, setLoadingTable] = useState(false);

  // pagination
  const [currentPage, setCurrentPage] = useState(pagination?.page || 1);
  const rowsPerPage = 10;
  const totalPages = Math.ceil(
    pagination
      ? pagination?.total / rowsPerPage
      : slug === 'anomaly' && (search || value.length > 0)
        ? filteredDataCount / rowsPerPage
        : data.length / rowsPerPage,
  );
  //  console.log(selection);
  const DelToggleLoading = (id: string, value: boolean) => {
    setDelLoading((prevState) => ({
      ...prevState,
      [id]: value,
    }));
  };

  // getting data from api
  useEffect(() => {
    if (!hasFetched.current) {
      hasFetched.current = true;
      if (slug === 'collected-data') {
        (fetchData as (page: number) => void)(currentPage);
      } else {
        (fetchData as () => void)();
      }
      getAssetTypeAll();
    } else if (slug === 'collected-data') {
      // Only refetch for collected-data when page changes
      (fetchData as (page: number) => void)(currentPage);
    }
  }, [currentPage, slug]);

  const toggleLoading = (id: string, value: boolean, type: string) => {
    // Implement loading toggle logic
    console.log('Toggle loading:', id, value, type);
  };

  const currentData = useMemo(() => {
    return slug === 'collected-data' ? (Array.isArray(data) ? data : []) : data; // For anomaly, always use full data, pagination happens after filtering
  }, [data, slug]);

  useEffect(() => {
    setSortedData(currentData);
    let filteredData;

    if (value.length > 0) {
      filteredData = currentData.filter((item: any) =>
        value.includes(
          item.reviewState === null ? 'Pending' : item.reviewState ? 'Accepted' : 'Rejected',
        ),
      );
    } else {
      filteredData = currentData;
    }

    if (search.trim()) {
      const searchTerm = search.toLowerCase();
      filteredData = filteredData.filter((data: any) =>
        data.items.some((item: any) => {
          let activity = item.customFactor?.activity || {};
          let eFactors = item.customFactor?.eFactors || {};
          let uom = item.customFactor?.uom || {};

          return (
            item.companyAsset?.assetName?.toLowerCase().includes(searchTerm) ||
            Object.values(activity).some((value) =>
              value?.toString().toLowerCase().includes(searchTerm),
            ) ||
            Object.values(eFactors).some((value) =>
              value?.toString().toLowerCase().includes(searchTerm),
            ) ||
            Object.values(uom).some((value) =>
              value?.toString().toLowerCase().includes(searchTerm),
            ) ||
            item.reportingYear?.toString().includes(search)
          );
        }),
      );
    }

    // Store the filtered count for pagination calculation
    setFilteredDataCount(filteredData.length);

    setSortedData(
      slug === 'collected-data'
        ? filteredData
        : filteredData.slice((currentPage - 1) * rowsPerPage, currentPage * rowsPerPage),
    );
  }, [value, search, currentData, currentPage, rowsPerPage, slug]);

  const handleSearchChange = (event: string | undefined) => {
    setSearch(event || '');
    // Reset to page 1 when search changes
    if (slug === 'anomaly') {
      setCurrentPage(1);
    }
  };

  const toggleRow = (id: string) =>
    setSelection((current) =>
      current.includes(id) ? current.filter((item) => item !== id) : [...current, id],
    );
  const toggleAll = () =>
    setSelection((current) =>
      current.length === data.length ? [] : data.map((item: any) => item.id),
    );

  // delete dataset
  const del = async (e: any, id: string) => {
    try {
      DelToggleLoading(id, true);
      await Requests.S2.deleteDataset([e]);
      toast.success('Deleted Successfully');
      DelToggleLoading(id, false);
    } catch (error) {
      toast.error('Failed to Delete');
      DelToggleLoading(id, false);
    }
  };
  const rows = sortedData?.map((item) => {
    const selected = selection.includes(item.id);

    let assetType,
      fromDate,
      toDate,
      assetName,
      activity,
      eFactors,
      uom,
      quantity,
      reportingYear,
      dataset: any,
      index: number,
      Emissions;

    const evidence = item?.uploadFileLinks?.evidence;
    const evidenceKey = evidence !== undefined ? Object.keys(evidence) : [];
    item.items?.forEach((items: any, idx: number) => {
      const assets = assetTypeAll.find(
        (asset: any) => asset.id === items?.customFactor?.emissionSourceId,
      );
      assetType = assets?.asset;
      fromDate = items.fromDate;
      toDate = items.toDate;
      assetName = items?.companyAsset?.assetName;
      activity = items?.customFactor?.activity;
      eFactors = items?.customFactor?.eFactors;
      uom = items?.customFactor?.uom;
      quantity = items?.quantity;
      reportingYear = items?.reportingYear;
      dataset = items?.dataset;
      index = idx;
      Emissions = items?.calculatedCarbonFactors?.Total_Emissions;
    });

    return (
      <TableRow
        key={item.id}
        className={cn(
          'text-sm font-bold text-[#626364] text-center dark:text-gray-400 hover:bg-[#07838F1A]',
          selected && 'bg-[#07838F1A]',
        )}
      >
        <TableCell>
          <Checkbox
            className="data-[state=checked]:!text-white"
            checked={selection.includes(item.id)}
            onCheckedChange={() => toggleRow(item.id)}
          />
        </TableCell>
        <TableCell>
          <span
            className="flex justify-center items-center text-xl"
            onClick={() => {
              if (!DelLoading[item.id]) {
                del(dataset, item.id);
              }
            }}
          >
            {DelLoading[item?.id] ? (
              <Loading />
            ) : (
              <RiDeleteBin6Line className="cursor-pointer hover:text-red-500" />
            )}
          </span>
        </TableCell>
        <TableCell>
          <span
            className={`flex justify-center items-center text-xl ${
              item.reviewState !== null ? 'opacity-50 cursor-not-allowed' : ''
            }`}
            onClick={() => {
              if (item.reviewState === null) {
                open();
                setSelectedRow(item.id);
                setSelectedItems(index);
              }
            }}
          >
            <EditReviewManualInput
              status={item.reviewState}
              selectedRow={item.id}
              selectedItemsId={selectedItemsId}
            />
          </span>
        </TableCell>
        <TableCell>
          <div className="w-20 block mx-auto">
            <p className="">{item.uploadedDT?.split('T')[1]?.substring(0, 5)}</p>
          </div>
        </TableCell>
        <TableCell>
          <div className="w-20 block mx-auto">
            <p className="">{fromDate}</p>
          </div>
        </TableCell>
        <TableCell>
          <div className="w-20 block mx-auto">
            <p className="">{toDate}</p>
          </div>
        </TableCell>
        <TableCell>
          <div className="block mx-auto">{Emissions && formatNumber(Emissions)}</div>
        </TableCell>
        <TableCell>
          <div className="min-w-24 text-nowrap block mx-auto">{assetType}</div>
        </TableCell>
        <TableCell>
          <div className="w-24 block mx-auto">
            <p className="">{assetName}</p>
          </div>
        </TableCell>
        <TableCell>
          <div className="min-w-60 ">
            {activity &&
              Object.entries(activity).map(([key, value], idx) => (
                <p className="mt-3" key={idx}>
                  {formateTextFunction(key)}: {value as string}
                </p>
              ))}
          </div>
        </TableCell>
        <TableCell>
          <div className="min-w-60 ">
            {/* <p className="">{eFactors}</p> */}
            {eFactors &&
              Object.entries(eFactors).map(([key, value], idx) => (
                <p className="mt-3" key={idx}>
                  {formateTextFunction(key)}: {value as string}
                </p>
              ))}
          </div>
        </TableCell>
        <TableCell>
          <div className="min-w-60 ">
            {/* <p className="">{uom}</p> */}
            {uom &&
              Object.entries(uom).map(([key, value], idx) => (
                <p className="mt-3" key={idx}>
                  {formateTextFunction(key)}: {value as string}
                </p>
              ))}
          </div>
        </TableCell>
        <TableCell>
          <div className="block min-w-24  mx-auto">
            {/* <p className="">{quantity}</p> */}
            {quantity &&
              Object.entries(quantity).map(([key, value], idx) => (
                <p className="" key={idx}>
                  {formateTextFunction(key)}: {value as string}
                </p>
              ))}
          </div>
        </TableCell>
        <TableCell>
          <div className="w-24 block mx-auto">
            <p className="">{reportingYear}</p>
          </div>
        </TableCell>
        <TableCell>
          <div className="flex flex-wrap max-w-[200px] mx-5 text-wrap">
            {(evidenceKey &&
              evidenceKey.map((item, idx) => (
                <a
                  key={idx}
                  href={evidence[item]}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-500 hover:bg-blue-100 p-1 rounded-md block"
                >
                  {item}
                </a>
              ))) ||
              'Not Found'}
          </div>
        </TableCell>
        <TableCell>
          <p
            style={{
              backgroundColor: InputSource[item.inputType as string]?.bg,
              border: `2px solid ${InputSource[item.inputType as string]?.border}`,
              color: InputSource[item.inputType as string]?.text,
            }}
            className="p-2 text-nowrap rounded-3xl "
          >
            <span className="capitalize"> {item.inputType}</span>
          </p>
        </TableCell>
        <TableCell>
          <p
            style={{
              backgroundColor: UserType[item.userType as string]?.bg,
              border: `2px solid ${UserType[item.userType as string]?.border}`,
              color: UserType[item.userType as string]?.text,
            }}
            className="p-2 text-nowrap rounded-3xl "
          >
            <span className="capitalize">{item.userType}</span>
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
          <div className=" block mx-auto">
            <ApproveButton dataset={dataset} state={item?.reviewState} />
          </div>
        </TableCell>
      </TableRow>
    );
  });

  const changePage = (page: number) => {
    setCurrentPage(page);
  };

  // Build page items with ellipses: [1, '...', 5, 6, 7, '...', total]
  const pageItems = useMemo<(number | string)[]>(() => {
    const total = Math.max(totalPages || 1, 1);
    const items: (number | string)[] = [];
    const siblings = 1; // pages around current
    const boundary = 1; // always show first/last

    if (total <= 7) {
      for (let i = 1; i <= total; i++) items.push(i);
      return items;
    }

    const start = Math.max(2, currentPage - siblings);
    const end = Math.min(total - 1, currentPage + siblings);

    items.push(1);

    if (start > boundary + 1) {
      items.push('...');
    } else {
      for (let i = 2; i < start; i++) items.push(i);
    }

    for (let i = start; i <= end; i++) items.push(i);

    if (end < total - boundary - 0) {
      if (end < total - 1) items.push('...');
    } else {
      for (let i = end + 1; i < total; i++) items.push(i);
    }

    if (total > 1) items.push(total);

    return items;
  }, [currentPage, totalPages]);

  return (
    <>
      {isLoading || !data.length ? (
        <Loading />
      ) : (
        <>
          <div className="bg-white dark:bg-[#282828] dark:text-white mt-7 p-1 rounded-lg overflow-hidden">
            <div className="p-2 mt-1 Find-the-records  grid items-center  xl:justify-between px-4 bg-white dark:bg-[#282828] dark:text-white xl:grid-cols-3 rounded-t-lg w-full">
              <div className="xl:col-span-1 w-full flex justify-center xl:justify-start"></div>
              <div className="xl:col-span-2 grid items-start  justify-center grid-cols-1 lg:grid-cols-3 xl:grid-cols-4 sm:items-center w-full lg:gap-5">
                <div className="md:col-span-1 hidden xl:flex justify-center items-center m-3  p-2 rounded-lg shadow-sm ms-auto "></div>

                <div className="relative w-full col-span-2 Find-the-records-via-search-bar">
                  <Input
                    placeholder="Search by Topic Area or Assessment Question"
                    value={search}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                      handleSearchChange(e.target.value)
                    }
                    className="dark:bg-[#2d2d2d] dark:text-white dark:border-gray-700 pr-10 focus:!ring-2 focus:ring-primary"
                  />
                  <CiSearch className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                </div>
                <div className="Find-the-records-via-filters md:col-span-1 m-3 bg-white hover:bg-white border-2 border-[#E8E7EA] rounded-lg shadow-sm md:ms-auto mx-auto w-full">
                  <ReviewSelectFilter setValue={setValue} value={value} />
                </div>
              </div>
            </div>
            <>
              {(search && sortedData?.length === 0) ||
              (value.length && sortedData?.length === 0) ? (
                <h1 className="mt-5 text-center capitalize">Your Search is not Found</h1>
              ) : (
                <>
                  <div className="dark:bg-[#282828] dark:text-gray-400 rounded-md border w-full overflow-x-auto">
                    <Table className="p-2 bg-white shadow-lg dark:bg-[#282828] dark:text-gray-400 min-w-max">
                      <TableHeader className=" pb-6 bg-[#f5f4f5] dark:bg-[#282828] dark:text-gray-400 text-secondary-500 font-bold text-base text-center">
                        <TableRow>
                          <TableHead className="w-10">
                            <Checkbox
                              className="data-[state=checked]:!text-white"
                              onCheckedChange={toggleAll}
                              checked={selection?.length === data?.length}
                            />
                          </TableHead>
                          <TableHead className="text-center Manage-and-Review-your-Data-Delete">
                            {t('Delete')}
                          </TableHead>
                          <TableHead className="text-center Manage-and-Review-your-Data-Edit">
                            {t('Edit')}
                          </TableHead>
                          <TableHead className="text-center">{t('Time Stamp')}</TableHead>
                          <TableHead className="text-center">{t('From')}</TableHead>
                          <TableHead className="text-center">{t('To')}</TableHead>
                          <TableHead className="text-center">{t('Emissions')}</TableHead>
                          <TableHead className="text-center">{t('Assets Type')}</TableHead>
                          <TableHead className="text-center">{t('Assets')}</TableHead>
                          <TableHead className="text-center">{t('Activity')}</TableHead>
                          <TableHead className="text-center">{t('eFactor')}</TableHead>
                          <TableHead className="text-center">{t('UOM')}</TableHead>
                          <TableHead className="text-center">{t('Quantity')}</TableHead>
                          <TableHead className="text-center">{t('Reporting Year')}</TableHead>
                          <TableHead className="text-center">{t('Evidence/Notes')}</TableHead>
                          <TableHead className="text-center">{t('Input Source')}</TableHead>
                          <TableHead className="text-center">{t('User Type')}</TableHead>
                          <TableHead className="text-center">{t('Status')}</TableHead>
                          <TableHead className="text-center">{t('Action')}</TableHead>
                          {/* <TableHead className="text-center">
                            <span className="flex justify-center gap-3">
                              <span className="bg-white text-[#404B52] rounded-md w-8 h-8 flex justify-center items-center text-sm font-medium cursor-pointer">
                                <MdKeyboardArrowLeft />
                              </span>
                              <span className="bg-white text-[#404B52] rounded-md w-8 h-8 flex justify-center items-center text-sm font-medium cursor-pointer">
                                <MdKeyboardArrowRight />
                              </span>
                            </span>
                          </TableHead> */}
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
                      showing Data {(currentPage - 1) * rowsPerPage + 1} to{' '}
                      {Math.min(
                        currentPage * rowsPerPage,
                        pagination
                          ? pagination?.total
                          : slug === 'anomaly' && (search || value.length > 0)
                            ? filteredDataCount
                            : data.length,
                      )}{' '}
                      of{' '}
                      {pagination
                        ? pagination?.total
                        : slug === 'anomaly' && (search || value.length > 0)
                          ? filteredDataCount
                          : data.length}{' '}
                      entries
                    </p>
                    <Pagination
                      className={`flex justify-center mt-5 ${!sortedData?.length ? 'hidden' : ''}`}
                    >
                      <PaginationContent>
                        <PaginationItem>
                          <PaginationPrevious
                            onClick={() => {
                              if (pagination) {
                                pagination?.has_prev && changePage(currentPage - 1);
                              } else {
                                currentPage > 1 && changePage(currentPage - 1);
                              }
                            }}
                            className={cn(
                              pagination
                                ? !pagination?.has_prev && 'pointer-events-none opacity-50'
                                : currentPage <= 1 && 'pointer-events-none opacity-50',
                            )}
                          />
                        </PaginationItem>
                        {pageItems.map((p, idx) => (
                          <PaginationItem key={`${p}-${idx}`}>
                            {p === '...' ? (
                              <PaginationEllipsis />
                            ) : (
                              <PaginationLink
                                href="#"
                                isActive={p === currentPage}
                                onClick={(e) => {
                                  e.preventDefault();
                                  if (typeof p === 'number' && p !== currentPage) changePage(p);
                                }}
                              >
                                {p as number}
                              </PaginationLink>
                            )}
                          </PaginationItem>
                        ))}
                        <PaginationItem>
                          <PaginationNext
                            onClick={() => {
                              if (pagination) {
                                pagination?.has_next && changePage(currentPage + 1);
                              } else {
                                currentPage < totalPages && changePage(currentPage + 1);
                              }
                            }}
                            className={cn(
                              pagination
                                ? !pagination?.has_next && 'pointer-events-none opacity-50'
                                : currentPage >= totalPages && 'pointer-events-none opacity-50',
                            )}
                          />
                        </PaginationItem>
                      </PaginationContent>
                    </Pagination>
                  </div>
                </>
              )}
            </>
          </div>
          {/* {console.log(selectedRow)} */}
          {selectedRow && opened && (
            <h1>hello</h1>
            // <UpdateReviewPopUp
            //   opened={opened}
            //   onClose={close}
            //   data={selectedRow && data.find((item: any) => item.id === selectedRow)}
            //   assetTypeAll={assetTypeAll}
            //   setSelectedItems={setSelectedItems}
            //   setSelectedRow={setSelectedRow}
            //   selectedItemsId={selectedItemsId}
            // /></>
          )}
        </>
      )}
    </>
  );
};

export default ManualInputTable;

const ApproveButton = ({ dataset, state }: { dataset: string; state: boolean | null }) => {
  const { approvingDatasetId, approveDataset } = useEmissionsReviewStore();
  const isApproving = approvingDatasetId === dataset;

  const handleApprove = async () => {
    try {
      await approveDataset(dataset);
      toast.success('Approved successfully');
    } catch (error) {
      toast.error('Failed to approve');
    }
  };

  return (
    <Button
      className={`bg-primary text-white hover:text-white rounded-lg 
              ${
                state === true
                  ? 'bg-primary/50 cursor-not-allowed'
                  : 'bg-primary hover:bg-primary'
              }`}
      disabled={state === true || isApproving}
      onClick={handleApprove}
    >
      {isApproving ? <Loading /> : 'Approved'}
    </Button>
  );
};
