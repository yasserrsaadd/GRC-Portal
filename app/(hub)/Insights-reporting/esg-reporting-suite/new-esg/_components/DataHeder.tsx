import { Button } from '@/components/ui/button'
import React from 'react'

export default function DataHeder() {
  return (
    <div className='flex justify-between items-center w-full'>
      <div>
        <h2 className='text-lg font-bold text-text'>ESG Data Collection Progress</h2>
        <p className='text-muted-foreground'>Complete all sections for multi-framework reporting</p>
      </div>
      <div>
        <Button>
        Generate Report
      </Button>
      </div>
    </div>
  )
}
