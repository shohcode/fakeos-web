import { Bell, ChevronDown, ChevronRight, Circle, Clock, Cpu, FileText, FolderClosed, Settings, Zap } from 'lucide-react'
import React from 'react'
import AnalogClock from './AnalogClock'
import { Progress } from '../ui/progress'


const cards = [

    {
        id: 2,
        icon: <FileText />,
        name: "Create New File"
    },
    {
        id: 3,
        icon: <FolderClosed />,
        name: "Create New Folder"
    },
    {
        id: 4,
        icon: <Settings />,
        name: "Open Settings"
    },
]

function ClockWidget() {
    return (
        <div className='w-full flex flex-col gap-8 justify-between '>
            <div className='flex items-center gap-6 justify-end'>
                <Bell />
                <div className='flex items-center gap-3'>
                    <div className='flex items-center justify-center bg-accent w-10 h-10 rounded-full'>
                        <h2>S</h2>
                    </div>
                    <div className='flex items-center'>
                        <h2>shohruh</h2>
                        <ChevronDown />
                    </div>
                </div>
            </div>

            <div className='w-80 flex items-center justify-end bg-[#0D1117] px-2 py-2 rounded-lg border-2 border-white/10'>
                <div className='w-full flex flex-col gap-2'>
                    <h1 className='text-3xl font-bold'>16:45</h1>
                    <div className='flex items-center gap-1'>
                        <p>Monday,</p>
                        <p>Dec 24,2026</p>
                    </div>
                </div>
                <div>
                    <AnalogClock />
                </div>
            </div>

            <div className='bg-[#0D1117] px-2 py-2 rounded-lg border-2 border-white/10'>
                <div className='flex flex-col gap-2'>
                    <div className='flex items-center justify-between'>
                        <div className='flex items-center gap-2'>
                            <Cpu className='text-accent' size={30} />
                            <h2 className='font-bold'>System Info</h2>
                        </div>
                        <Circle size={12} fill='#22C55E' className='text-green-400' />
                    </div>
                    <hr className='w-full text-white/10' />
                </div>
                <div className='flex flex-col items-start gap-4'>
                    <div className='w-full flex items-center justify-between'>
                        <p>OS</p>
                        <p>FakeOS v1.0</p>
                    </div>
                    <div className='w-full flex items-center justify-between'>
                        <p>Kernel</p>
                        <p>6.18.65-1-cachyos-list</p>
                    </div>
                    <div className='w-full flex flex-col items-center gap-1'>
                        <div className='w-full flex items-center justify-between'>
                            <p>Ram</p>
                            <p>5.90/7.43 gb</p>
                        </div>
                        <Progress value={79.4} />
                    </div>
                    <div className='w-full flex flex-col items-center gap-1'>
                        <div className='w-full flex items-center justify-between'>
                            <p>CPU</p>
                            <p>12%</p>
                        </div>
                        <Progress value={12} />
                    </div>

                </div>

            </div>

            <div className='flex flex-col gap-6 bg-[#0D1117] px-2 py-2 rounded-lg border-2 border-white/10'>
                <div className='flex items-center gap-2'>
                    <Zap size={28} className='text-accent' />
                    <h1 className='font-semibold'>Quick Actions</h1>
                </div>
                <div className='flex flex-col gap-4'>
                    {cards.map((card) => (
                        <div key={card.id} className='w-full flex items-center justify-between px-2 py-2 bg-white/10 rounded-lg'>
                            <div className='flex items-center gap-4' >
                                {card.icon}
                                <p>{card.name}</p>
                            </div>
                            <ChevronRight />
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}

export default ClockWidget