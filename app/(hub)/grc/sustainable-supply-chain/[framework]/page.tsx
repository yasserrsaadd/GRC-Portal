'use client';
import React from 'react'
import { AssessmentTypeData, overviewCards } from '../_staticData'
import AssessementTypeCard from '../components/AssessementTypeCard'
import InternalForm from '../components/InternalForm';

import { useParams } from 'next/navigation';
import { FaCheckCircle } from 'react-icons/fa';
import AssessmentDataTable from '../components/AssessmentDataTable';

const SustinableSupplyChainFramWork = () => {
    const params = useParams();
    // The dynamic segment is called 'framework' in the route
    const framework = params?.framework as string || '';

    const openAssessmentForm = (param: string) => {
        console.log("🚀 ~ openAssessmentForm ~ param:", param)
    }

    return (
        <div>
            <h3>frame work : {framework} </h3>
            <InternalForm framework={framework} />

            <div className="grid grid-cols-1 gap-6 px-2 py-4">
                {
                    AssessmentTypeData.map((item, idx) => (
                        <AssessementTypeCard clickFunction={(type) => openAssessmentForm(type)} key={idx} {...item} />
                    ))
                }
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-2">
                {overviewCards.map((card) => (
                    <article
                        key={card.title}
                        className={`border-2 rounded-xl p-5 `}
                    >
                        <h4 className="font-semibold mb-3 text-base">
                            {card.title}
                        </h4>
                        <ul className="space-y-2">
                            {card.items.map((item, i) => (
                                <li
                                    key={i}
                                    className="flex items-center gap-2"
                                >
                                    <span className="w-4 h-4 flex items-center justify-center text-primary">
                                        <FaCheckCircle />
                                    </span>
                                    <span>{item}</span>
                                </li>
                            ))}
                        </ul>
                    </article>
                ))}
            </div>

            <AssessmentDataTable />
        </div>
    )
}

export default SustinableSupplyChainFramWork