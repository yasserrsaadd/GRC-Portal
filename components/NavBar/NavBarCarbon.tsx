import { Suspense } from 'react'
import NavBarNavigationTabs from './NavBarNavigationTabs'

const NavBarCarbon = () => {
  return (
    <div className='py-2 flex justify-between w-full items-center'>
      <div>
        <h1 className="text-lg font-bold text-primary ">
          Scope3Connect
        </h1>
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

export default NavBarCarbon