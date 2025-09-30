import React from 'react'
import QuickCapAssignment from './QuickCapAssignment'
import CapRegister from './CapRegister'

export default function Cap() {
    const [refetchState, setRefetchState] = React.useState(false);

    const handleRefetchData = () => {
        setRefetchState(prev => !prev);
    };
    return (
        <div className=' md:col-span-4 lg:col-span-6 xl:col-span-9'>
            <QuickCapAssignment refetchData={handleRefetchData} />
            <CapRegister refetchState={refetchState} />
        </div>
    )
}
