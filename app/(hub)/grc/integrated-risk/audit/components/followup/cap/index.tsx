import React from 'react'
import QuickCapAssignment from './QuickCapAssignment'
import CapRegister from './CapRegister'

export default function Cap() {
    return (
        <div className=' md:col-span-4 lg:col-span-6 xl:col-span-9'>
            <QuickCapAssignment />
            <CapRegister />
        </div>
    )
}
