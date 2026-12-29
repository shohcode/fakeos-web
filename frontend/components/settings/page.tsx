import { Settings } from 'lucide-react'
import React from 'react'
import Input from './input'
import Cardsetting from './card-setting'

function Setting() {
    return (
        <div className='w-full h-screen shrink-0 flex flex-col px-2 py-4 gap-8 bg-background'>
            <div className='flex items-center justify-between'>
                <div className='flex items-center gap-4'>
                    <div className='flex items-center justify-center w-20 h-20 rounded-lg bg-card'>
                        <Settings size={40} />
                    </div>
                    <div className='flex flex-col'>
                        <h1 className='text-foreground'>Settings</h1>
                        <p className='text-foreground'>Customize your FakeOs experience</p>
                    </div>
                </div>

                <Input className='outline-none bg-transparent' placeholder='Search files...' />
            </div>
            <div>
                <Cardsetting />
            </div>
        </div>
    )
}

export default Setting