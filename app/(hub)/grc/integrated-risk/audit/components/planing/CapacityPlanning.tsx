import CapacitySenarioes from '@/components/auditSystem/tableactions/planning/CapacitySenarioes';
import { SimpleModal } from '@/components/SimpleModal';
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import usePlanningStore from '@/store/audit/planningStore';
import { AiOutlineBarChart } from 'react-icons/ai';

const CapacityPlanning = () => {

  const { currentPlan, setCurrentPlan } = usePlanningStore()

  const handleChange = (field: string, value: any) => {
    if (!currentPlan) return;

    setCurrentPlan({
      ...currentPlan,
      [field]: value,
    });
  };
    return (
        <div>
            <Accordion
                type="single"
                collapsible
                className="w-full border-2 border-border-strong rounded-lg px-2"
                defaultValue="item-1"
            >
                <AccordionItem value="item-1">
                    <AccordionTrigger className='mb-3'>
                        <div className='flex items-center gap-2'>
                        <AiOutlineBarChart size={20} />
                        Capacity Planning
                        </div>
                        </AccordionTrigger>
                    <AccordionContent className="flex flex-col gap-4 text-balance p-2">

                        <div className="w-full rounded-lg">
                            <div className="grid grid-cols-1 lg:grid-cols-6 gap-4 mb-4">
                                <div className="flex flex-col gap-1">
                                    <Label className="text-sm text-color-primary">FTEs</Label>
                                    <Input
                                        type="number"
                                        value={currentPlan?.ftes}
                                        className="border-border-strong focus:border-none border outline-none focus:outline-none bg-color-page"
                                        onChange={(e) => {
                                            handleChange("ftes", Number(e.target.value));
                                        }}
                                    />
                                </div>
                                <div className="flex flex-col gap-1">
                                    <Label className="text-sm text-color-primary">Workdays / FTE</Label>
                                    <Input
                                        type="number"
                                        value={currentPlan?.work_days_per_fte }
                                        className="border-border-strong focus:border-none border outline-none focus:outline-none bg-color-page"
                                        onChange={(e) => {
                                            handleChange("work_days_per_fte", Number(e.target.value));
                                        }}
                                    />
                                </div>
                                <div className="flex flex-col gap-1">
                                    <Label className="text-sm text-color-primary">Hours / Day</Label>
                                    <Input
                                        type="number"
                                        value={currentPlan?.hours_per_day}
                                        className="border-border-strong focus:border-none border outline-none focus:outline-none bg-color-page"
                                        onChange={(e) => {
                                            handleChange("hours_per_day", Number(e.target.value));
                                        }}
                                    />
                                </div>
                                <div className="flex flex-col gap-1">
                                    <Label className="text-sm text-color-primary">Non-Audit %</Label>
                                    <Input
                                        type="number"
                                        value={currentPlan?.non_audit_percent}
                                        className="border-border-strong focus:border-none border outline-none focus:outline-none bg-color-page"
                                        onChange={(e) => {
                                            handleChange("non_audit_percent", Number(e.target.value));
                                        }}
                                    />
                                </div>
                                <div className="flex flex-col gap-1">
                                    <Label className="text-sm text-color-primary">Training %</Label>
                                    <Input
                                        type="number"
                                        value={currentPlan?.training_percent}
                                        className="border-border-strong focus:border-none border outline-none focus:outline-none bg-color-page"
                                        onChange={(e) => {
                                            handleChange("training_percent", Number(e.target.value));
                                        }}
                                    />
                                </div>
                                <div className="flex flex-col gap-1">
                                    <Label className="text-sm text-color-primary">Admin %</Label>
                                    <Input
                                        type="number"
                                        value={currentPlan?.admin_percent}
                                        className="border-border-strong focus:border-none border outline-none focus:outline-none bg-color-page"
                                        onChange={(e) => {
                                            handleChange("admin_percent", Number(e.target.value));
                                        }}
                                    />
                                </div>
                            </div>
                            <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 mb-4">
                                <div className="flex flex-col gap-1">
                                    <Label className="text-sm text-color-primary">Total Available Hours</Label>
                                    <Input
                                    onChange={() =>  {}}
                                        value={currentPlan?.total_available_hours}
                                        disabled
                                        className="border-border-strong focus:border-none border outline-none focus:outline-none bg-color-page"
                                    />
                                </div>
                                <div className="flex flex-col gap-1">
                                    <Label className="text-sm text-color-primary">Planned Hours</Label>
                                    <Input
                                    onChange={() =>  {}}
                                        value={currentPlan?.planned_hours}
                                        disabled
                                        className="border-border-strong focus:border-none border outline-none focus:outline-none bg-color-page"
                                    />
                                </div>
                                <div className="flex flex-col gap-1">
                                    <Label className="text-sm text-color-primary">Utilization</Label>
                                    <Input
                                    onChange={() =>  {}}
                                        value={currentPlan?.utilization_percent}
                                        disabled
                                        className="border-border-strong focus:border-none border outline-none focus:outline-none bg-color-page text-orange-500 font-semibold"
                                    />
                                </div>
                                <div className="flex flex-col gap-1">
                                    <Label className="text-sm text-color-primary">Buffer Hours</Label>
                                    <Input
                                    onChange={() =>  {}}
                                        value={currentPlan?.buffer_hours}
                                        disabled
                                        className="border-border-strong focus:border-none border outline-none focus:outline-none bg-color-page"
                                    />
                                </div>
                            </div>
                            <div className="flex items-center justify-end">
                                <SimpleModal leftIcon={<AiOutlineBarChart size={20} />}
                                    className='bg-bg-1 hover:bg-primary/10 border-2 text-primary border-primary flex items-center gap-2'
                                    buttonName='View Scenarios'
                                >
                                    <CapacitySenarioes />

                                </SimpleModal>
                            </div>
                        </div>

                    </AccordionContent>
                </AccordionItem>

            </Accordion>
        </div>
    )
}

export default CapacityPlanning