"use client";
import HeatMap from "@/components/iroSystem/HeatMap";
import { Separator } from "@/components/ui/separator";
import { memo } from "react";


const IroAssessmentSection = memo(function IroAssessmentSection() {
    return (
        <div className="overflow-hidden">

            <Separator />
            <div className="px-4 pb-2">
                <HeatMap />
            </div>

        </div>
    );
});


export default IroAssessmentSection;