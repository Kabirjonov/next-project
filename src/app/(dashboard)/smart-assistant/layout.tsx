import React from 'react'

export default function SmartAssistantLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className='max-w-5xl mx-auto'>
      {children}
    </div>
  )
}