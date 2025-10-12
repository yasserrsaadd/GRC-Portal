import { Button } from '@/components/common';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { BOARD_DATA, SCREENING_CARDS } from '@/data/DueDiligence';
import { FaPlus } from 'react-icons/fa';
import BoardCard from './BoardCard';
import NewScreeningForm from './NewScreeningForm';
import ScreeningCard from './ScreeningCard';
import NewAnalysisForm from '../DueDiligence/NewAnalysisForm';

function Board() {
  return (
    <>
      <div className="flex justify-between items-center">
        <div>
          <h2 className="font-bold text-2xl">Pre-Investment Screening</h2>
          <p className="text-secondery">AI-powered initial screening and red flag detection</p>
        </div>
        {/* PopUP */}
        <>
          <Dialog>
            <DialogTrigger>
              <Button variant="PRIMARY" className="flex gap-2 items-center">
                <FaPlus size={13} /> New Screening
              </Button>
            </DialogTrigger>
            <DialogContent className="bg-white dark:bg-[#161616] border-subtle sm:max-w-2xl md:max-w-3xl">
              <DialogHeader className="border-b-2 border-subtle pb-5">
                <DialogTitle>Pre-Investment AI Analysis</DialogTitle>
              </DialogHeader>
              {/* content */}
              {/* <NewScreeningForm /> */}
              <NewAnalysisForm/>
            </DialogContent>
          </Dialog>
        </>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mt-5">
        {BOARD_DATA.map((card, i) => (
          <BoardCard key={i} card={card} />
        ))}
      </div>

      <div className="mt-5 grid grid-cols-1 gap-5">
        {SCREENING_CARDS.map((card) => (
          <ScreeningCard key={card.id} card={card} />
        ))}
      </div>
    </>
  );
}

export default Board;
