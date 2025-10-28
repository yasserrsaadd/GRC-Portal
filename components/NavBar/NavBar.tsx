'use client';
import { ThemeToggle } from '@/components/theme-toggle';
import { useAuthStore } from '@/lib/stores/authStore';
import { Suspense } from 'react';
import { FaSearch } from 'react-icons/fa';
import { NavUser } from '../nav-user';
import NavBarNavigationTabs from './NavBarNavigationTabs';

const NavBar = () => {
  const { user } = useAuthStore();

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

      <div className='flex items-center gap-2'>
        <button className='rounded-full text-primary bg-primary/10 hover:bg-primary/15 transition-all aspect-square h-8 w-8 flex justify-center items-center'>
          <FaSearch size={16} />
        </button>
        <ThemeToggle />
        <NavUser user={user} />
      </div>
    </div>
  )
}

export default NavBar