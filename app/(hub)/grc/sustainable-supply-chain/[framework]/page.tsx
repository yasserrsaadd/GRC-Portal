'use client';
import React from 'react'
import { AssessmentTypeData } from '../_staticData'
import AssessementTypeCard from '../components/AssessementTypeCard'
import InternalForm from '../components/InternalForm';

const SustinableSupplyChainFramWork = () => {


    const openAssessmentForm = (params: string) => {
        console.log("🚀 ~ openAssessmentForm ~ params:", params)

    }





    return (
        <div>
            
            <InternalForm framework={''} />
            <div className="grid grid-cols-1 gap-6 px-2 py-4">
                {
                    AssessmentTypeData.map((item, idx) => (
                        <AssessementTypeCard clickFunction={(type) => openAssessmentForm(type)} key={idx} {...item} />
                    ))
                }

            </div>
        </div>
    )
}

export default SustinableSupplyChainFramWork