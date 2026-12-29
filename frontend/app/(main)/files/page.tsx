import FilesArea from '@/components/files/files-area'
import MoreButton from '@/components/files/toolbar/MoreButton'
import NewButton from '@/components/files/toolbar/NewButton'
import RefreshButton from '@/components/files/toolbar/RefreshButton'
import UpLoadButton from '@/components/files/toolbar/UpLoadButton'
import { Bell, GamepadDirectional, LayoutGrid, List, Minus, Search, Square, X } from 'lucide-react'
import React from 'react'

function Files() {
    return (
        <div className='w-full h-screen shrink-0 flex flex-col gap-8 px-2 py-4  bg-background'>
            <div className='flex items-center justify-between'>
                <div className='flex items-center'>
                    <img src="/folder-64.png" alt="" />
                    <div className='flex flex-col'>
                        <h1>Files</h1>
                        <p>Manage your files and folder</p>
                    </div>
                </div>
                <div className='flex items-center gap-4'>
                    <div className='flex items-start gap-2 bg-control py-2 px-2 rounded-lg'>
                        <Search />
                        <input type="text" className='w-full outline-none background-transparent' placeholder='Search Files...' />
                    </div>
                    <Bell />
                    <div className='flex items-center gap-4'>
                        <Minus />
                        <Square />
                        <X />
                    </div>
                </div>
            </div>
            <div className='w-full  flex items-center justify-between '>
                <div className='flex items-center gap-4'>
                    <NewButton />
                    <UpLoadButton />
                    <RefreshButton />
                    <MoreButton />

                </div>
                <div className='flex items-center gap-3 border-2 border-border rounded-lg'>
                    <div className='px-3 py-2 bg-blue-500 rounded-lg'><LayoutGrid /></div>
                    <div className='px-3 py-2 bg-control rounded-lg' ><List /></div>
                    <div className='px-3 py-2 bg-control rounded-lg'>
                        <GamepadDirectional />
                    </div>

                </div>
            </div>

            <FilesArea />

        </div>
    )
}

export default Files