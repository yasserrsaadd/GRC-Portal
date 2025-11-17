import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { useState } from 'react';

// import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from "@/components/ui/sheet";

import { Button } from "@/components/ui/button";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import usePlanningStore from "@/store/audit/planningStore";
import Link from "next/link";
import { BiTable } from "react-icons/bi";
import EngagementsTableData from "./EngagementsTableData";
import EngagementTimeLine from "./EngagementTimeLine";


export default function EngagementsTable() {
  const [engagementsView, setEngagementsView] = useState<'table' | 'timeline'>('table');
  const { currentPlan } = usePlanningStore()


  return (

    <>
      {/* <Timeline /> */}
      <div className="flex rounded-xl max-w-[1100px] overflow-x-scroll">

        {/* Right Panel */}
        <>

          {/* MAIN ACCORDION */}
          <Accordion type="multiple" defaultValue={["overview", "capacity", "engagements"]} className="space-y-4 border-2 border-border-muted w-full p-2 rounded-xl">

            {/* Engagements Section */}
            <AccordionItem value="engagements">
              <AccordionTrigger>
                <div className="flex items-center gap-2">
                  <BiTable size={20} />
                  Engagements (Multi-Year)
                </div>
              </AccordionTrigger>
              <AccordionContent>
                <div className="flex items-center justify-between mb-3">
                  <div className="flex gap-2">
                    <Badge className="bg-success text-white">{Math.min(6, 7)}/{4} High Risks Covered</Badge>
                    <Badge className="bg-warning text-black">{6} Critical Risks Unaddressed</Badge>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      onClick={() => setEngagementsView('table')}
                      className={`${(engagementsView === 'table'
                        ? 'bg-primary text-white'
                        : 'text-primary bg-bg-4'
                      )}`
                      }
                    >
                      Table
                    </Button>
                    <Button
                      onClick={() => setEngagementsView('timeline')}
                      className={`${(engagementsView === 'timeline'
                        ? 'bg-primary text-white'
                        : 'text-primary bg-bg-4'
                      )}`
                      }
                    >
                      Timeline
                    </Button>
                    {/* <Button className="flex items-center bg-primary text-white gap-1"><Filter className="h-4 w-4" />Filter</Button> */}

                    {
                      currentPlan?.id ?
                      <Link
                        target="_self"
                        href={`/grc/integrated-risk/create-engagement?planId=${currentPlan?.id}`}
                        title="Add Engagement"
                        className={`${currentPlan?.id ? 'bg-primary' : 'bg-primary-muted cursor-not-allowed pointer-events-none'} flex items-center gap-1  p-2 rounded-lg text-white`}
                        aria-disabled={!currentPlan?.id}
                      >
                        + Add Engagement
                      </Link>

                      :
                    <Tooltip>
                      <TooltipTrigger asChild className="cursor-not-allowed bg-muted text-primary-muted" >
                        <Button className="cursor-not-allowed bg-muted text-primary-muted" >+ Add Engagement</Button>
                      </TooltipTrigger>
                      <TooltipContent>
                        <p>
                          Please select a plan to add an engagement.
                          </p>
                      </TooltipContent>
                    </Tooltip>

                    }



                  </div>
                </div>

                {engagementsView === 'table' && (
                  <EngagementsTableData />
                )}

                {engagementsView === 'timeline' && (
                  <EngagementTimeLine />
                )}
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </>
      </div>
    </>

  );
}
