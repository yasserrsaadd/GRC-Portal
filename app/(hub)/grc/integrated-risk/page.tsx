import React from 'react'
import SwitcherCard from './components/SwitcherCard'
import { IoIosWarning } from '@/public/assets/ImageSVG'

export default function page() {
  return (
    <div>
        <SwitcherCard title='Audit Management' icon={<IoIosWarning className='size-8'/>} path='/grc/integrated-risk/audit'/>
    </div>
  )
}
