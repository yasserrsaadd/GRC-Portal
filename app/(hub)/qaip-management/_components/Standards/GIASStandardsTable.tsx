import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Spinner } from '@/components/ui/spinner';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Textarea } from '@/components/ui/textarea';
import { useAlert } from '@/context/alert-context';
import { mockDomains } from '@/data/QAIP';
import Requests from '@/lib/api';
import type { Domain, RatingType } from '@/lib/types/qaip.types';
import { Link2, Upload } from 'lucide-react';
import { useEffect, useState } from 'react';

const ratingColors: Record<RatingType, string> = {
  Conforms:
    'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400 border-green-300 dark:border-green-700',
  'Not Assessed':
    'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400 border-gray-300 dark:border-gray-700',
  Partially:
    'bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-400 border-orange-300 dark:border-orange-700',
  Generally:
    'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400 border-blue-300 dark:border-blue-700',
  'Not Conform':
    'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400 border-red-300 dark:border-red-700',
};

function GIASStandardsTable() {
  const { addAlert } = useAlert();
  const [domains, setDomains] = useState<Domain[]>(mockDomains);
  const [isLoading, setIsLoading] = useState(false);
  const [GIASData, setGIASData] = useState(null);

  const fetchGIASFramwork = async () => {
    setIsLoading(true);
    try {
      const res = await Requests.QaManagement.getGIASFramework();
      setGIASData(res);
      console.log('data', res);
    } catch (error) {
      addAlert({
        type: 'error',
        title: 'Error fetching GIAS assessment data',
        duration: 5000,
      });
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchGIASFramwork();
  }, []);

  const handleFileUpload = (domainIndex: number, standardIndex: number, file: File | null) => {
    const updated = [...domains];
    updated[domainIndex].standards[standardIndex].evidenceFile = file;
    setDomains(updated);
  };

  const handleUrlChange = (domainIndex: number, standardIndex: number, url: string) => {
    const updated = [...domains];
    updated[domainIndex].standards[standardIndex].evidenceUrl = url;
    setDomains(updated);
  };

  const handlePracticeChange = (domainIndex: number, standardIndex: number, value: string) => {
    const updated = [...domains];
    updated[domainIndex].standards[standardIndex].yourPractice = value;
    setDomains(updated);
  };

  const handleNotesChange = (domainIndex: number, standardIndex: number, notes: string) => {
    const updated = [...domains];
    updated[domainIndex].standards[standardIndex].notes = notes;
    setDomains(updated);
  };

  if (isLoading)
    return (
      <div className="flex justify-center h-64 items-center text-primary">
        <Spinner className="size-8" />
      </div>
    );

  return (
    <div className="w-full space-y-8 mt-8">
      {domains.map((domain, domainIndex) => (
        <div key={domain.id} className=" overflow-hidden">
          {/* Domain Header */}
          <div className="mb-5 text-primary">
            <h3 className="text-lg font-bold ">{domain.name}</h3>
          </div>

          {/* Domain Table */}
          <div className="overflow-x-auto border border-border rounded-md">
            <Table>
              <TableHeader>
                <TableRow className="border-border-muted bg-bg-3">
                  <TableHead className="font-medium text-text-muted w-[100px] p-4">Code</TableHead>
                  <TableHead className="font-medium text-text-muted min-w-[200px] p-4 text-center">
                    Standard
                  </TableHead>
                  <TableHead className="font-medium text-text-muted min-w-[250px] p-4 text-center">
                    Your Practice
                  </TableHead>
                  <TableHead className="font-medium text-text-muted min-w-[200px] p-4 text-center">
                    Evidence
                  </TableHead>
                  <TableHead className="font-medium text-text-muted w-[150px] p-4 text-center">
                    Assessor Rating
                  </TableHead>
                  <TableHead className="font-medium text-text-muted min-w-[200px] p-4 text-center">
                    Notes
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {domain.standards.map((standard, standardIndex) => (
                  <TableRow key={`${domain.id}-${standard.code}`} className=" border-border-muted">
                    {/* Code */}
                    <TableCell className="font-medium py-4 px-4">
                      <div>
                        <div className="font-bold text-text-muted">{standard.code}</div>
                      </div>
                    </TableCell>

                    {/* Standard */}
                    <TableCell className="py-4 px-4">
                      <div className="space-y-1 text-center min-w-[200px] max-w-[450px] whitespace-normal break-words">
                        <p className="font-bold text-text-muted">{standard.title}</p>
                        <p className="text-sm text-text-muted">{standard.description}</p>
                      </div>
                    </TableCell>

                    {/* Your Practice */}
                    <TableCell className="align-top py-4 px-4">
                      <Textarea
                        value={standard.yourPractice}
                        onChange={(e) =>
                          handlePracticeChange(domainIndex, standardIndex, e.target.value)
                        }
                        placeholder="Describe your practice..."
                        className="min-h-[100px] min-w-[300px] resize-none border-border-muted focus-visible:ring-1 focus-visible:ring-accent text-text-muted"
                      />
                    </TableCell>

                    {/* Evidence */}
                    <TableCell className="align-top py-6 min-w-[300px]">
                      <div className="space-y-2 px-4">
                        <div className="w-full">
                          <div className="gap-2 w-full text-text-subtle">
                            <input
                              type="file"
                              id={`file-${domainIndex}-${standardIndex}`}
                              className="hidden"
                              onChange={(e) =>
                                handleFileUpload(
                                  domainIndex,
                                  standardIndex,
                                  e.target.files?.[0] || null,
                                )
                              }
                            />
                            <label
                              htmlFor={`file-${domainIndex}-${standardIndex}`}
                              className="flex items-center gap-2 px-3 py-2 text-sm border border-border-muted rounded-md cursor-pointer transition-colors hover:ring-1 hover:ring-accent text-text-subtle"
                            >
                              <Upload className="w-4 h-4" />
                              <span>Click to upload evidence</span>
                            </label>
                            {standard.evidenceFile && (
                              <span className="text-xs truncate max-w-[100px]">
                                {standard.evidenceFile.name}
                              </span>
                            )}
                          </div>
                        </div>

                        <div className="relative">
                          <Link2 className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-subtle" />
                          <Input
                            value={standard.evidenceUrl}
                            onChange={(e) =>
                              handleUrlChange(domainIndex, standardIndex, e.target.value)
                            }
                            placeholder="Enter URL"
                            className="pl-10 focus-visible:ring-1 focus-visible:ring-accent border border-border-muted placeholder:text-text-subtle"
                          />
                        </div>
                      </div>
                    </TableCell>

                    {/* Assessor Rating */}
                    <TableCell className="text-center align-middle py-4">
                      <div className="flex items-center justify-center min-w-[150px]">
                        <Badge className={`${ratingColors[standard.rating]} border`}>
                          {standard.rating}
                        </Badge>
                      </div>
                    </TableCell>

                    {/* Notes */}
                    <TableCell className="align-top py-4 px-4">
                      <Textarea
                        value={standard.notes}
                        onChange={(e) =>
                          handleNotesChange(domainIndex, standardIndex, e.target.value)
                        }
                        placeholder="Add notes..."
                        className="min-h-[100px] min-w-[270px] resize-none focus-visible:ring-1 focus-visible:ring-accent border-border-muted"
                      />
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </div>
      ))}
    </div>
  );
}

export default GIASStandardsTable;
