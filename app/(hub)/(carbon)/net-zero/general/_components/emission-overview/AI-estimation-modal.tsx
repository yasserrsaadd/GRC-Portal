'use client';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { AIRecommendations, RecommendationsDecisionSighStartIcon } from '@/public/assets/ImageSVG';
import AIestimationForm from './AI-estimation-form';

const AIestimationModal = () => {
  return (
    <>
      <Dialog>
        <DialogTrigger className="flex items-center justify-center gap-2 text-sm lg:text-base text-white bg-gradient-to-r from-[#2C5A8C] via-[#1C889C] to-[#13B1A8] hover:bg-[#e6f3f4] hover:text-white rounded-lg border-0 px-4 py-2">
          <RecommendationsDecisionSighStartIcon />
          <span>Generate AI Estimation</span>
        </DialogTrigger>
        <DialogContent className="bg-white dark:bg-[#282828]">
          <DialogHeader>
            <DialogTitle className="flex items-center text-xl font-bold font-inter border-b-2 border-primary pb-2 ">
            <AIRecommendations />
            <span className="ms-2 bg-gradient-to-r from-[#2C5085] via-[#236D8B] to-[#12B6AD] text-transparent bg-clip-text">
              AI Estimation
            </span>
            </DialogTitle>
            <AIestimationForm/>
          </DialogHeader>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default AIestimationModal;
