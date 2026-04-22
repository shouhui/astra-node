import React from 'react'
import Footer from '../components/Footer'
import Navbar from '../components/Navbar'

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-col min-h-screen">
        <header className="sticky top-0 z-50 flex items-center justify-between w-full px-4 border-b h-14 shrink-0 bg-background backdrop-blur-xl">
            <Navbar></Navbar>
        </header>
        <main className='flex-1'>{children}</main>
        <Footer></Footer>
    </div>
  )
}
