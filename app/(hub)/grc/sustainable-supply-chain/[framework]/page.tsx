'use client';

import { SimpleModal } from '@/components/SimpleModal';
import { useParams } from 'next/navigation';
import React from 'react';
import { FaCheckCircle } from 'react-icons/fa';
import { FaArrowRightLong } from 'react-icons/fa6';
import { PiBuildingApartmentLight, PiUsersThree } from 'react-icons/pi';
import InternalForm from '../../../../../components/sustainableSupplyChain/forms/internalForm';
import SupplierInformationForm from '../../../../../components/sustainableSupplyChain/forms/supplierInformationForm';
import AssessmentDataTable from '../../../../../components/sustainableSupplyChain/main/assessmentDataTable';

const overviewCards = [
    {
      title: "Framework Details",
      items: [
        "Categories: 6",
        "Questions: 30",
        "Estimated Time: 45-60 minutes",
        "Applicability: All industries and supplier types",
      ],
    },
    {
      title: "Maturity Levels",
      items: [
        "Beginning (1-2)",
        "Developing (2-3)",
        "Maturing (3-4)",
        "Advanced (4-5)",
        "Leading (5)",
      ],
    },
  ];




const SustinableSupplyChainFramWork = () => {
    const params = useParams();
    // The dynamic segment is called 'framework' in the route
    const framework = params?.framework as string || '';

    // add refetch state boolean
    const [refetch, setRefetch] = React.useState(false);


    return (
        <div>
            <div className="grid grid-cols-1 gap-6 px-2 py-4">
                <div className="grid grid-cols-1 gap-6">
                    {/* Internal Assessment Button */}
                    <button
                        className="relative cursor-pointer rounded-3xl w-full border-2 p-6 shadow-sm transition-all text-left"
                    >
                        <div className="flex bg-inset justify-center items-center w-16 h-16 rounded-full mb-4">
                            <PiBuildingApartmentLight size={24} />
                        </div>
                        <h2 className="text-[22px] font-semibold mb-1">
                            Internal Assessment
                        </h2>
                        <p className="text-base mt-1 mb-3">
                            Assess your own organization’s compliance and readiness for ChainSight Sustainable Procurement requirements.
                        </p>
                        <div className="flex max-md:flex-col justify-between mt-4 p-4 rounded-lg">
                            <div>
                                {[
                                    "Self-evaluation mode",
                                    "Internal compliance tracking",
                                    "Strategic planning support",
                                ].map((item, index) => (
                                    <div
                                        key={index}
                                        className="flex items-center gap-2 mb-2 last:mb-0"
                                    >
                                        <FaCheckCircle className="text-lg" />
                                        <span className="text-base">
                                            {item}
                                        </span>
                                    </div>
                                ))}
                            </div>
                            <SimpleModal Button={
                                <button className="self-end font-semibold mt-4 flex gap-2 items-center hover:underline">
                                    Start Assessment <FaArrowRightLong />
                                </button>
                            } >
                                <InternalForm framework={framework} refetchFn={()=> setRefetch(!refetch)} />
                            </SimpleModal>
                        </div>
                    </button>
                    {/* Supplier Assessment Button */}
                    <button
                        className="relative cursor-pointer rounded-3xl w-full border-2 p-6 shadow-sm transition-all text-left"
                    >
                        <div className="flex bg-inset justify-center items-center w-16 h-16 rounded-full mb-4">
                            <PiUsersThree size={24} /></div>
                        <h2 className="text-[22px] font-semibold mb-1">
                            Supplier Assessment
                        </h2>
                        <p className="text-base mt-1 mb-3">
                            Evaluate supplier compliance and capabilities for ChainSight Sustainable Procurement requirements.
                        </p>
                        <div className="flex max-md:flex-col justify-between mt-4 p-4 rounded-lg">
                            <div>
                                {[
                                    "Supplier evaluation mode",
                                    "Shareable assessment URLs",
                                    "Risk categorization",
                                ].map((item, index) => (
                                    <div
                                        key={index}
                                        className="flex items-center gap-2 mb-2 last:mb-0"
                                    >
                                        <FaCheckCircle className="text-lg" />
                                        <span className="text-base">
                                            {item}
                                        </span>
                                    </div>
                                ))}
                            </div>
                            <SimpleModal Button={
                                <h5 className="self-end font-semibold mt-4 flex gap-2 items-center hover:underline cursor-pointer">
                                    Start Assessment <FaArrowRightLong />
                                </h5>
                            }>
                                <SupplierInformationForm framework={framework} refetchFn={ ()=> setRefetch(!refetch) } />
                            </SimpleModal>
                        </div>
                    </button>
                </div>

            </div>


            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-2">
                {overviewCards.map(({title,items}) => (
                    <article
                        key={title}
                        className={`border-2 rounded-xl p-5 `}
                    >
                        <h4 className="font-semibold mb-3 text-base">
                            {title}
                        </h4>
                        <ul className="space-y-2">
                            {items.map((item, i) => (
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


            <AssessmentDataTable refetch={refetch}/>
        </div>
    )
}

export default SustinableSupplyChainFramWork