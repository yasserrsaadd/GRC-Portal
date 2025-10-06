import React from 'react'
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
                <NavBarNavigationTabs />
                
            </div>

        </div>
    )
}

export default NavBar