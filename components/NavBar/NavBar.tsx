import React, { Suspense } from 'react'
import NavBarNavigationTabs from './NavBarNavigationTabs'

const NavBar = () => {
    return (
        <div className='py-2 flex justify-between w-full items-center'>
            <div>
                <h1 className="text-lg font-bold text-primary ">
                    Your Intelligence Hub
                </h1>
                <div className="text-sm text-muted-foreground font-normal">
                    Governance <span className="mx-1">·</span> Sustainability <span className="mx-1">·</span> Intelligence
                </div>
            </div>


            <div className=''>
                <Suspense fallback={
                    <div className="inline-flex gap-3 bg-brand-light border-2 border-strong rounded-2xl p-1 px-3">
                        <div className="py-1 px-2 rounded-lg text-sm">Loading...</div>
                    </div>
                }>
                    <NavBarNavigationTabs />
                </Suspense>
                
            </div>

        </div>
    )
}

export default NavBar