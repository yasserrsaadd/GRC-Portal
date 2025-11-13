import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { useState } from 'react';

// import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from "@/components/ui/sheet";

import { Button } from "@/components/common";
import usePlanningStore from "@/store/audit/planningStore";
import Link from "next/link";
import { BiTable } from "react-icons/bi";
import EngagementsTableData from "./EngagementsTableData";
import EngagementTimeLine from "./EngagementTimeLine";


export default function EngagementsTable() {
  const [engagementsView, setEngagementsView] = useState<'table' | 'timeline'>('table');
  const { currentPlan} = usePlanningStore()


  return (

    <>
{/* <Timeline /> */}
      <div className="flex rounded-xl max-w-[1100px] overflow-x-scroll">

        {/* Right Panel */}
        <>

          {/* MAIN ACCORDION */}
          <Accordion type="multiple" defaultValue={["overview", "capacity", "engagements"]} className="space-y-4 border-2 border-border-strong w-full p-2 rounded-xl">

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
                    <Link target="_self" href={`/grc/integrated-risk/create-engagement?planId=${currentPlan?.id}`} className="flex items-center gap-1 bg-primary p-2 rounded-lg text-white">+ Add Engagement</Link>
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
