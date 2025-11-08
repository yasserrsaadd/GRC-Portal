"use client";

import { Button } from '@/components/ui/button';
import { Calendar } from "@/components/ui/calendar";
import { Input } from "@/components/ui/input";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Calendar as CalendarIcon } from 'lucide-react';
import { useState } from 'react';
import { BiSolidDownload } from "react-icons/bi";

function formatDate(date: Date | undefined) {
  if (!date) {
    return ""
  }
  return date.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  })
}

function isValidDate(date: Date | undefined) {
  if (!date) {
    return false
  }
  return !isNaN(date.getTime())
}

export default function ConfigureReport() {
  const [selectedReportType, setSelectedReportType] = useState<'single' | 'multi'>('single')
  const [selectedFramework, setSelectedFramework] = useState<string>('GRI')

  // Date picker states
  const [startDate, setStartDate] = useState<Date | undefined>(new Date("2024-01-01"))
  const [endDate, setEndDate] = useState<Date | undefined>(new Date("2024-12-31"))
  const [startDateOpen, setStartDateOpen] = useState(false)
  const [endDateOpen, setEndDateOpen] = useState(false)
  const [startMonth, setStartMonth] = useState<Date | undefined>(startDate)
  const [endMonth, setEndMonth] = useState<Date | undefined>(endDate)
  const [startValue, setStartValue] = useState(formatDate(startDate))
  const [endValue, setEndValue] = useState(formatDate(endDate))

  const frameworks = [
    { id: 'GRI', name: 'GRI', percentage: 92 },
    { id: 'GCC', name: 'GCC', percentage: 89 },
    { id: 'ISSB-S1', name: 'ISSB S1', percentage: 78 },
    { id: 'ISSB-S2', name: 'ISSB S2', percentage: 85 },
    { id: 'CSRD', name: 'CSRD', percentage: 73 },
    { id: 'SASB', name: 'SASB', percentage: 71 },
  ]

  return (
    <div className='space-y-6'>
      {/* Report Type Section */}
      <div className='space-y-3'>
        <h3 className='font-semibold text-text'>Report Type</h3>
        <div className='grid grid-cols-2 gap-4'>
          {/* Single Framework Report */}
          <div
            onClick={() => setSelectedReportType('single')}
            className={`relative p-6 rounded-lg border-2 cursor-pointer transition-all ${selectedReportType === 'single'
              ? 'border-primary bg-accent'
              : 'border-border-main bg-background hover:border-gray-300'
              }`}
          >
            <h4 className={`text-lg font-semibold mb-2 ${selectedReportType === 'single'
              ? 'text-primary'
              : 'text-text'
              }`}>Single Framework Report</h4>
            <p className='text-sm text-muted-foreground'>Report using one primary framework</p>
          </div>

          {/* Multi-Framework Report */}
          <div
            onClick={() => setSelectedReportType('multi')}
            className={`relative p-6 rounded-lg border-2 cursor-pointer transition-all ${selectedReportType === 'multi'
              ? 'border-[#CB30E0] bg-[#6750A414]'
              : 'border-border-main bg-background hover:border-gray-300'
              }`}
          >
            <div className='absolute top-3 right-3 px-3 py-1 bg-[#CB30E0] text-white text-xs font-bold rounded'>
              SMART
            </div>
            <h4 className={`text-lg font-semibold mb-2 ${selectedReportType === 'multi'
              ? 'text-[#CB30E0]'
              : 'text-text'
              }`}>Multi-Framework Report</h4>
            <p className='text-sm text-muted-foreground'>Combine multiple frameworks with auto-mapping</p>
          </div>
        </div>
      </div>

      {/* Primary Framework Section */}
      <div className='space-y-3'>
        <h3 className='font-semibold text-text'>Primary Framework</h3>
        {selectedReportType === 'multi' && (
          <p className='text-text bg-[#6750A414] border p-2 px-4 rounded-lg border-[#CB30E0]'><span className='font-bold'>Smart Mode:</span> Data entered once auto-populates all selected frameworks with validated confidence scores</p>
        )}
        <div className='grid grid-cols-3 gap-4'>
          {frameworks
            .slice(0, selectedReportType === 'multi' ? 3 : frameworks.length)
            .map((framework) => (
              <div
                key={framework.id}
                onClick={() => setSelectedFramework(framework.id)}
                className={`p-6 rounded-lg border-2 cursor-pointer transition-all text-center ${selectedFramework === framework.id
                  ? `${selectedReportType === 'single'
                    ? 'bg-primary border-primary text-white'
                    : 'text-[#CB30E0] bg-[#4F378A14]'
                  } `
                  : 'border-border-main bg-background text-text hover:border-gray-300'
                  }`}
              >
                <h4 className='text-lg font-semibold mb-1'>{framework.name}</h4>
                <p className={`text-sm`}>
                  {framework.percentage}%
                </p>
              </div>
            ))}
        </div>
      </div>

      {/* Reporting Period Section */}
      <div className='space-y-3'>
        <h3 className='font-semibold text-text'>Reporting Period</h3>
        <div className='grid grid-cols-2 gap-4'>
          {/* Start Date Picker */}
          <div className='relative'>
            <Input
              value={startValue}
              placeholder='01/01/2024'
              className='pr-10'
              onChange={(e) => {
                const date = new Date(e.target.value)
                setStartValue(e.target.value)
                if (isValidDate(date)) {
                  setStartDate(date)
                  setStartMonth(date)
                }
              }}
              onKeyDown={(e) => {
                if (e.key === "ArrowDown") {
                  e.preventDefault()
                  setStartDateOpen(true)
                }
              }}
            />
            <Popover open={startDateOpen} onOpenChange={setStartDateOpen}>
              <PopoverTrigger asChild>
                <Button
                  variant="ghost"
                  className="absolute top-1/2 right-2 size-6 -translate-y-1/2 p-0"
                >
                  <CalendarIcon className="size-4 text-gray-400" />
                  <span className="sr-only">Select date</span>
                </Button>
              </PopoverTrigger>
              <PopoverContent
                className="w-auto overflow-hidden p-0"
                align="end"
                alignOffset={-8}
                sideOffset={10}
              >
                <Calendar
                  mode="single"
                  selected={startDate}
                  captionLayout="dropdown"
                  month={startMonth}
                  onMonthChange={setStartMonth}
                  onSelect={(date) => {
                    setStartDate(date)
                    setStartValue(formatDate(date))
                    setStartDateOpen(false)
                  }}
                />
              </PopoverContent>
            </Popover>
          </div>

          {/* End Date Picker */}
          <div className='relative'>
            <Input
              value={endValue}
              placeholder='31/12/2024'
              className='pr-10'
              onChange={(e) => {
                const date = new Date(e.target.value)
                setEndValue(e.target.value)
                if (isValidDate(date)) {
                  setEndDate(date)
                  setEndMonth(date)
                }
              }}
              onKeyDown={(e) => {
                if (e.key === "ArrowDown") {
                  e.preventDefault()
                  setEndDateOpen(true)
                }
              }}
            />
            <Popover open={endDateOpen} onOpenChange={setEndDateOpen}>
              <PopoverTrigger asChild>
                <Button
                  variant="ghost"
                  className="absolute top-1/2 right-2 size-6 -translate-y-1/2 p-0"
                >
                  <CalendarIcon className="size-4 text-gray-400" />
                  <span className="sr-only">Select date</span>
                </Button>
              </PopoverTrigger>
              <PopoverContent
                className="w-auto overflow-hidden p-0"
                align="end"
                alignOffset={-8}
                sideOffset={10}
              >
                <Calendar
                  mode="single"
                  selected={endDate}
                  captionLayout="dropdown"
                  month={endMonth}
                  onMonthChange={setEndMonth}
                  onSelect={(date) => {
                    setEndDate(date)
                    setEndValue(formatDate(date))
                    setEndDateOpen(false)
                  }}
                />
              </PopoverContent>
            </Popover>
          </div>
        </div>
      </div>

      {/* Generate Button */}
      <Button className={`w-full py-6 text-base font-semibold ${selectedReportType === 'multi' ? 'bg-[#CB30E0] hover:bg-[#df53f1] text-white' : ''} `}>
        <BiSolidDownload />
        Generate Report Preview
      </Button>
    </div>
  )
}
