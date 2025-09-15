import React from 'react'
import SwitcherCard from './components/SwitcherCard'
import { IoIosWarning } from '@/public/assets/ImageSVG'

export default function page() {
  return (
    <div>
        <h1 className='text-3xl font-bold' style={{color: "var(--brand-600)"}}>Integrated Risk, Impact & Audit Management</h1>
    <div className='mt-8'>
          <SwitcherCard title='Risk Management' icon={<IoIosWarning className='size-8'/>} path='audit-system'/>
    </div>
    </div>
  )
}
