'use client'
import styles from './desktop.module.css'
import ClockWidget from '@/components/desktop/clock-widget'
import DesktopArea from '@/components/desktop/desktop-area'
import { Search } from 'lucide-react'
import React, { useState } from 'react'

function Desktop() {
    const [openArea, setOpenArea] = useState(false)
    return (
        <div className={`${styles.desktop} flex items-start  justify-between gap-8 px-5 py-5`}>
            <div className=' flex flex-col items-start gap-8 '>
                <div className='pl-4'>
                    <div className='w-[600px] px-3 rounded-lg border-2 border-white/10 py-3 flex items-center gap-2 bg-[#0D1117] '>
                        <Search />
                        <input placeholder='Search files...' type="text" className='w-full bg-transparent outline-none' />
                    </div>
                </div>
                <div className='flex items-start gap-8 pl-4'>
                    <div className='flex flex-col items-center'>
                        <img src="/folder-64.png" alt="" />
                        <h1 className='font-normal'>Documents</h1>
                    </div>
                    <div className='flex flex-col items-center'>
                        <img src="/image-folder-64.png" alt="" />
                        <h1 className='font-normal'>Pictures</h1>
                    </div>
                    <div className='flex flex-col items-center'>
                        <img src="/downloaded-folder-64.png" alt="" />
                        <h1 className='font-normal'>Downloads</h1>
                    </div>
                    <div className='flex flex-col items-center'>
                        <img src="/recycle-bin-64.png" alt="" />
                        <h1 className='font-normal'>Recycle Bin</h1>
                    </div>

                </div>
                <DesktopArea />
            </div>
            <div className='w-full '>
                <ClockWidget />
            </div>
        </div>
    )
}

export default Desktop