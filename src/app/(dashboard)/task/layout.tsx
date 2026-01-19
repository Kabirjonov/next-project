import React from 'react'
import GlobalHeader from '@/components/dashboard/globalHeader'
import TaskManager from '@/components/dashboard/tasks/TaskManager'

export default function TaskLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
  <GlobalHeader>
    <TaskManager />
  </GlobalHeader>

    <div className='max-w-5xl mx-auto'>
      {children}
    </div>
    </>
    )
}