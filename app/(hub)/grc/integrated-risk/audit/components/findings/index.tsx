"use client";
import dynamic from "next/dynamic";
import React from 'react'

const FindingsForm = dynamic(() => import("./FindingsForm"), { ssr: false });
const FindingsTable = dynamic(() => import("./FindingsTable"), { ssr: false });

export default function Findings() {
  return (
    <div className='flex flex-col gap-4'>
        <FindingsForm />
        <FindingsTable  />
    </div>
  )
}
