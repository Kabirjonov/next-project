import { FinanceHeader } from '@/components/dashboard/finance/financeheader'
import GlobalHeader from '@/components/dashboard/globalHeader'
import React from 'react'

export default function FinanceLayout({ children }: { children: React.ReactNode }) {
  return (
    <div>
        <GlobalHeader ><FinanceHeader /></GlobalHeader>
        <div className='border-b border-border max-w-5xl mx-auto'>
        {children}
        </div>
    </div>
  )
}
