import React from 'react'
import { IoIosWarning } from '@/public/assets/ImageSVG'
import SwitcherCard from './components/SwitcherCard'

export default function page() {
  return (
    <div>
        <SwitcherCard title='Audit Management' icon={<IoIosWarning className='size-8'/>} path='/grc/integrated-risk/audit'/>
    </div>
  )
}
