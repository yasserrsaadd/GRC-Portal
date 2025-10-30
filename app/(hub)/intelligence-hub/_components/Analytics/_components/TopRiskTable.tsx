import { useEffect, useRef, useState } from 'react';
// import requests from "@/Api/requests";
import { Spinner } from '@/components/ui/spinner';
import { Table, TableBody, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import Requests from '@/lib/api';
import { ExportIcon } from '@/public/assets/icons';
import * as htmlToImage from 'html-to-image';
import TopRiskRow from './TopRiskRow';

const TopRiskTable = () => {
  const [tableData, settableData] = useState<ITopRisks[]>([]);

  const [loading, setloading] = useState(false);

  const getData = async () => {
    setloading(true);
    try {
      const res = await Requests.S3.getRisks();
      settableData(res);
    } catch (er) {
      console.log('🚀 ~ getData ~ er:', er);
    }
    setloading(false);
  };

  useEffect(() => {
    getData();
  }, []);

  const tableRef = useRef(null);

  const handleExportPNG = () => {
    if (tableRef.current) {
      const element = tableRef.current as HTMLElement;

      htmlToImage
        .toPng(element, {
          quality: 0.95,
          pixelRatio: 2,
          backgroundColor: '#f5f5f5',
          width: element.scrollWidth, // Capture full width including overflow
          height: element.scrollHeight, // Capture full height including overflow
          style: {
            transform: 'scale(1)',
            transformOrigin: 'top left',
          },
        })
        .then((dataUrl) => {
          const link = document.createElement('a');
          link.href = dataUrl;
          link.download = 'Top-10-risks.png';
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
        })
        .catch((error) => {
          console.error('Error exporting PNG:', error);
          alert('Failed to export PNG. Please try again.');
        });
    }
  };

  const rows =
    tableData &&
    tableData?.map((item: ITopRisks, i) => {
      return <TopRiskRow item={item} key={i} i={i} />;
    });

  return (
    <div className=" bg-bg-1 shadow-md rounded-2xl p-4">
      <div className="flex flex-wrap justify-between items-center">
        <h5 className="text-xl">Top 10 Risks</h5>

        <button
          onClick={handleExportPNG}
          className="bg-primary/15 text-primary flex justify-between items-center rounded-xl p-3 gap-2 hover:bg-primary/25 transition-colors"
        >
          {/* <MdOutlineFilterList /> */}
          <ExportIcon />
          <span className="text-sm font-bold">PNG Export</span>
        </button>
      </div>

      <div className="mt-5">
        <div ref={tableRef} className=" overflow-x-auto">
          <Table>
            <TableHeader className="bg-bg-3">
              <TableRow className="border-border-muted">
                <TableHead>Event</TableHead>
                <TableHead>Score</TableHead>
                <TableHead>Trend</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {loading ? (
                <TableRow className="border-border-muted h-20 w-full text-center">
                  <td colSpan={3} className="text-center py-8">
                    <Spinner />
                  </td>
                </TableRow>
              ) : (
                rows
              )}
            </TableBody>
          </Table>
        </div>
      </div>
    </div>
  );
};

export default TopRiskTable;
