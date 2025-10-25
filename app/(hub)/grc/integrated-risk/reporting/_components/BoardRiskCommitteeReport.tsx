'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Download, Eye, TrendingUp } from 'lucide-react';
import { useState } from 'react';
import { MdOutlineTaskAlt } from "react-icons/md";
import { SlEnergy } from "react-icons/sl";
import { ConfigureBoardRiskModal } from './ConfigureBoardRiskModal';

export function BoardRiskCommitteeReport() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const sections = [
    { label: 'Top 10 Risks Heatmap', checked: true },
    { label: 'Control Effectiveness', checked: true },
    { label: 'Trend Analysis', checked: true },
    { label: 'Open Action Items', checked: true },
  ];

  const handleOpenModal = () => {
    console.log('Opening modal...');
    setIsModalOpen(true);
  };

  return (
    <>
      <Card className="bg-[#07838F0D] dark:from-teal-950/20 dark:to-cyan-950/20 border-[#359A9B] dark:border-teal-800">
        <CardHeader>
          <div className="flex items-start justify-between">
            <div className="flex items-start gap-3">
              <div className="p-3 bg-[#359A9B] rounded-full">
                <TrendingUp className="w-6 h-6 text-white" />
              </div>
              <div>
                <CardTitle className="text-gray-900 dark:text-white mb-1">
                  Board Risk Committee Report
                </CardTitle>
                <CardDescription className="text-gray-700 dark:text-gray-300">
                  Timely & current status reporting
                </CardDescription>
              </div>
            </div>
            <span className="flex items-center font-medium text-xs px-4 py-1 bg-[#07838F1A] dark:bg-teal-900/50 text-teal-700 dark:text-teal-300 rounded-full">
              <SlEnergy className='mr-1' /> Auto-Generated
            </span>
          </div>
        </CardHeader>

        <CardContent className="space-y-4">
          <div className='border border-[#E8E7EA] bg-[#FFFFFF] dark:bg-[#293233] p-4 rounded-lg'>
            <p className="font-medium text-[#333333] dark:text-gray-300 mb-2">
              Included Sections:
            </p>
            <div className="grid grid-cols-2 gap-3">
              {sections.map((section, index) => (
                <div key={index} className="flex items-center gap-2">
                  <MdOutlineTaskAlt className="w-4 h-4 text-teal-600 dark:text-teal-400" />
                  <span className="text-[#494949] dark:text-gray-300">
                    {section.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex gap-3 pt-2">
            <Button
              className="flex-1 bg-[#359A9B] hover:bg-teal-700 text-white"
              size="lg"
              onClick={handleOpenModal}
            >
              <Download className="w-4 h-4 mr-2" />
              Generate Report
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="border-[#359A9B] bg-[#f3f9f9] dark:bg-[#3d5252] dark:border-teal-700 text-[#359A9B] dark:text-teal-400 hover:bg-[#359A9B] dark:hover:bg-teal-950/30"
              onClick={handleOpenModal}
            >
              <Eye className="w-4 h-4 mr-2" />
              Preview
            </Button>
          </div>
        </CardContent>
      </Card>

      <ConfigureBoardRiskModal
        open={isModalOpen}
        onOpenChange={setIsModalOpen}
      />
    </>
  );
}
