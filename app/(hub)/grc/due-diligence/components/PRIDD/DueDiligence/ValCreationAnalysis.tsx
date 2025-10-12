'use client';
import { Button } from '@/components/common';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { ANALYSIS_CARDS } from '@/data/DueDiligence';
import { useState } from 'react';
import { FaPlus } from 'react-icons/fa';
import AnalysisCard from './AnalysisCard';
import NewAnalysisForm from './NewAnalysisForm';

function ValCreationAnalysis() {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <>
      <div className="mt-5 bg-white dark:bg-[#161616] rounded-md p-5 border border-subtle">
        <div className="flex flex-col gap-5 sm:flex-row items-center justify-between">
          <div className="text-center sm:text-start">
            <h2 className="font-bold text-2xl">AI Value Creation Analysis</h2>
            <p className="text-secondery">
              Upload documents for AI-powered value opportunity identification
            </p>
          </div>

          {/* PopUP */}
          <>
            <Dialog open={isOpen} onOpenChange={setIsOpen}>
              <DialogTrigger>
                <Button variant="PRIMARY" className="flex gap-2 items-center">
                  <FaPlus size={13} /> New Analysis
                </Button>
              </DialogTrigger>
              <DialogContent className="bg-white dark:bg-[#161616] border-subtle sm:max-w-2xl md:max-w-3xl">
                <DialogHeader className="border-b-2 border-subtle pb-5">
                  <DialogTitle>Due Diligence Value Creation Analysis</DialogTitle>
                </DialogHeader>
                {/* content */}
                <NewAnalysisForm onClose={() => setIsOpen(false)} />
              </DialogContent>
            </Dialog>
          </>
        </div>

        <div className="mt-5">
          {ANALYSIS_CARDS.map((card) => (
            <AnalysisCard key={card.id} card={card} />
          ))}
        </div>
      </div>
    </>
  );
}

export default ValCreationAnalysis;
