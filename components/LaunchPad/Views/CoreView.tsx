import React from 'react'
import LaunchPad from '../LaunchPad'

const CoreView = () => {
    return (
        <div>
            <div className="mb-6">
                <h2 className="text-xl font-bold">Browse by Category</h2>
                <p className="text-base mt-1">Choose a category, then a module</p>
            </div>
            <LaunchPad />
        </div>
    )
}

export default CoreView