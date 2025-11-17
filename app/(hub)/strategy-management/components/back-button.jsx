import { ArrowLeft } from 'lucide-react';
import { useStratigyContext } from '../context';
import { Button } from '@/components/ui/button';

const GoUpButton = () => {
  const { setActiveInitiativeId } = useStratigyContext();
  const handleClick = () => {
    setActiveInitiativeId(null);
  };

  return (
    <Button
      onClick={() => setTimeout(handleClick, 150)}
      variant="outline"
      className="flex-shrink-0 aspect-square w-12 h-12 border-2 border-border bg-background hover:bg-accent active:scale-95 transition-all"
    >
      <ArrowLeft className="h-5 w-5 text-primary" />
    </Button>
  );
};

export default GoUpButton;