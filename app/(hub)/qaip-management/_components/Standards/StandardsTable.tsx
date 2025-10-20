import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Textarea } from '@/components/ui/textarea';
import { mockData } from '@/data/QAIP';
import { RatingType, Standard } from '@/lib/types/qaip.types';

import { Link2, Upload } from 'lucide-react';
import { useState } from 'react';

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

function StandardsTable() {
  const [standards, setStandards] = useState<Standard[]>(mockData);

  const handleFileUpload = (index: number, file: File | null) => {
    const updated = [...standards];
    updated[index].evidenceFile = file;
    setStandards(updated);
  };

  const handleUrlChange = (index: number, url: string) => {
    const updated = [...standards];
    updated[index].evidenceUrl = url;
    setStandards(updated);
  };

  const handlePracticeChange = (index: number, value: string) => {
    const updated = [...standards];
    updated[index].yourPractice = value;
    setStandards(updated);
  };

  const handleNotesChange = (index: number, notes: string) => {
    const updated = [...standards];
    updated[index].notes = notes;
    setStandards(updated);
  };

  return (
    <div className="w-full border border-subtle rounded-lg bg-white dark:bg-[#161616] overflow-hidden mt-8">
      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow className="bg-[#F5F4F5] dark:bg-[#111827] border-subtle">
              <TableHead className="font-meduim text-muted dark:text-secondery w-[80px] p-4">
                Code
              </TableHead>
              <TableHead className="font-meduim text-muted dark:text-secondery min-w-[200px] p-4 text-center">
                Standard
              </TableHead>
              <TableHead className="font-meduim text-muted dark:text-secondery min-w-[250px] p-4 text-center">
                Your Practice
              </TableHead>
              <TableHead className="font-meduim text-muted dark:text-secondery min-w-[200px] p-4 text-center">
                Evidence
              </TableHead>
              <TableHead className="font-meduim text-muted dark:text-secondery w-[150px] p-4 text-center">
                Assessor Rating
              </TableHead>
              <TableHead className="font-meduim text-muted dark:text-secondery min-w-[200px] p-4 text-center">
                Notes
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {standards.map((standard, index) => (
              <TableRow
                key={standard.code}
                className="hover:bg-[#F9FAFB] dark:hover:bg-gray-900/50 border-subtle"
              >
                {/* Code */}
                <TableCell className="font-medium text-secondery py-4 px-4">
                  {standard.code}
                </TableCell>

                {/* Standard */}
                <TableCell className="py-4 text-center min-w-[200px] max-w-[450px] whitespace-normal break-words">
                  <div className="space-y-1">
                    <p className="font-bold">{standard.title}</p>
                    <p className="text-sm">{standard.description}</p>
                  </div>
                </TableCell>

                {/* Your Practice */}
                <TableCell className="align-top py-4 px-4">
                  <Textarea
                    value={standard.yourPractice}
                    onChange={(e) => handlePracticeChange(index, e.target.value)}
                    placeholder="Describe your practice..."
                    className="min-h-[100px] min-w-[300px] resize-none border-subtle focus-visible:ring-1 focus-visible:ring-accent"
                  />
                </TableCell>

                {/* Evidence */}
                <TableCell className="align-top py-6 min-w-[300px]">
                  <div className="space-y-2 px-4">
                    <div className="w-full">
                      <div className="gap-2 w-full text-[#B6B5BF]">
                        <input
                          type="file"
                          id={`file-${index}`}
                          className="hidden"
                          onChange={(e) => handleFileUpload(index, e.target.files?.[0] || null)}
                        />
                        <label
                          htmlFor={`file-${index}`}
                          className="flex items-center gap-2 px-3 py-2 text-sm border border-subtle rounded-md cursor-pointer transition-colors hover:ring-1 hover:ring-accent"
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
                      <Link2 className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#B6B5BF] " />
                      <Input
                        value={standard.evidenceUrl}
                        onChange={(e) => handleUrlChange(index, e.target.value)}
                        placeholder="Enter URL"
                        className="pl-10  focus-visible:ring-1 focus-visible:ring-accent border border-subtle placeholder:text-[#B6B5BF]"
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
                    onChange={(e) => handleNotesChange(index, e.target.value)}
                    placeholder="Add notes..."
                    className="min-h-[100px] min-w-[270px] resize-none focus-visible:ring-1 focus-visible:ring-accent border-subtle"
                  />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}

export default StandardsTable;
