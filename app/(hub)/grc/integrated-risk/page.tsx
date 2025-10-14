import React from 'react'
import SwitcherCard from './_components/SwitcherCard'
import {
  ESGDangerIcon,
  ESGReportingNoteSolidIcon,
  ESGTaskIcon,
  ESGShieldIcon,
  ESGStatusUpIcon,
  ESGClipboardIcon,
} from "@/public/assets/icons";

export default function page() {
  return (
    <div className='grid grid-cols-1 md:grid-cols-2 gap-6 p-6'>
      <SwitcherCard title='Universe and Governance' icon={<ESGDangerIcon active />} path='/grc/integrated-risk/universe-and-governance' />
      <SwitcherCard title='IRO Assessment' icon={<ESGTaskIcon active />} path='/grc/integrated-risk/iro-assessment' />
      <SwitcherCard title='Mitigation Strategies' icon={<ESGShieldIcon active />} path='/grc/integrated-risk/mitigation-strategies' />
      <SwitcherCard title='Analytics' icon={<ESGStatusUpIcon active />} path='/grc/integrated-risk/analytics' />
      <SwitcherCard title='Audit Management' icon={<ESGClipboardIcon active />} path='/grc/integrated-risk/audit' />
      <SwitcherCard title='Reporting' icon={<ESGReportingNoteSolidIcon active />} path='/grc/integrated-risk/reporting' />
    </div>
  )
}
