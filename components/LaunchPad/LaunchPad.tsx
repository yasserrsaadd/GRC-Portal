'use client';
import React from 'react'
import CategoryCards from './categoryCards/CategoryCards';
import LaunchPadModules from './LaunchPadModules/LaunchPadModules';

const LaunchPad = () => {

  const [activeCategory, setActiveCategory] = React.useState<string | null>(null);


  return (
    <div>
        <CategoryCards 
          setActiveCategory={setActiveCategory}
        />

        <LaunchPadModules 
          activeCategory={activeCategory}
          setActiveCategory={setActiveCategory}

        />

    </div>
  )
}

export default LaunchPad