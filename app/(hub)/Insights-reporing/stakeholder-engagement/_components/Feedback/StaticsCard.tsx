import { Stat } from '@/lib/types/stakeholder.types';
import React from 'react'

interface StaticsCardProps {
  stat: Stat;
}

function StaticsCard({ stat }: StaticsCardProps) {
  const { title, label, number } = stat;
  return (
    <div className="bg-white p-3 rounded border border-subtle flex gap-2 flex-col justify-between items-center dark:bg-[#161616]">
      <p className="text-center text-secondery text-md">
        {title}
      </p>
      <div className="font-semibold text-2xl flex gap-1 text-[#07838F]">
        {number}
        {label !== "" && <span>{label}</span>}
      </div>
    </div>
  )
}

export default StaticsCard