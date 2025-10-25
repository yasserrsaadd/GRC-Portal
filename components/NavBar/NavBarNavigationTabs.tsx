'use client'
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import React from 'react'

const tabs = ['Core', 'Insights', 'Data', 'Knowledge'];

const NavBarNavigationTabs = () => {
    const searchParams = useSearchParams();
    const query = searchParams.get("tab");
    return (
        <div className="inline-flex gap-3 p-1 px-3">
            {tabs.map((tab) => {
                const isActive = (query === null && tab === 'Core') || query === tab;
                return (
                    <Link
                        href={`/?tab=${tab}`}
                        key={tab}
                        className={` ${isActive ? 'bg-primary/10' : ''} py-1 px-4 rounded-lg text-lg transition-all duration-200 font-semibold ease-in-out`}
                    >
                        {tab}
                    </Link>
                );
            })}
        </div>
    )
}

export default NavBarNavigationTabs