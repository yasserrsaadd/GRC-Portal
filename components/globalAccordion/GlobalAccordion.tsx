import type React from 'react';
import type { ReactNode } from 'react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '../ui/accordion';

type GlobalAccordionProps = {
  leftIcon?: ReactNode;
  title: ReactNode;
  children: ReactNode;
    withBorder?: string;
}

const GlobalAccordion: React.FC<GlobalAccordionProps> = ({ leftIcon,withBorder = '', title, children }) => {
  return (
    <Accordion
      type="single"
      collapsible
      className={`w-full ${withBorder}`}
      defaultValue="item-1"
    >
      <AccordionItem value="item-1">
        <AccordionTrigger>
          <div className="flex items-center gap-2">
            {leftIcon}
            {title}
          </div>
        </AccordionTrigger>
        <AccordionContent>
          {children}
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  )
}

export default GlobalAccordion