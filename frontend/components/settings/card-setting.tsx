'use client'
import { ChevronDown, Globe, Monitor, Moon, MoveRight, Palette, Sun, SunMoon, ToggleRight } from 'lucide-react'
import { type ThemeMode, useTheme, type AccentCollor } from '@/contexts/theme-context'
import React, { useState } from 'react'
function Cardsetting() {
    const { accentColor, setAccentColor, themeMode, setThemeMode } = useTheme()
    const collors: { name: AccentCollor; color: string }[] = [
        { name: 'blue', color: 'bg-blue-500' },
        { name: 'purple', color: 'bg-purple-500' },
        { name: 'green', color: 'bg-green-500' },
        { name: 'orange', color: 'bg-orange-500' },
        { name: 'pink', color: 'bg-pink-500' },
        { name: 'yellow', color: 'bg-yellow-500' },
        { name: 'gray', color: 'bg-gray-400' },
        { name: 'cyan', color: 'bg-cyan-500' },
        { name: 'teal', color: 'bg-teal-500' },
        { name: 'indigo', color: 'bg-indigo-500' },
        { name: 'rose', color: 'bg-rose-500' },
        { name: 'lime', color: 'bg-lime-500' },
        { name: 'sky', color: 'bg-sky-500' },
        { name: 'violet', color: 'bg-violet-500' },
        { name: 'amber', color: 'bg-amber-500' },
    ]
    const darkCards: { icon: React.ReactNode; name: string, mode: ThemeMode }[] = [
        {
            icon: <Sun />,
            name: "Light",
            mode: "light"
        },
        {
            icon: <Moon />,
            name: "Dark",
            mode: "dark"

        },
        {
            icon: <SunMoon />,
            name: "Auto",
            mode: "auto"
        }
    ]
    return (
        <div className='flex items-start gap-4'>
            <div className='w-full flex flex-col gap-7 bg-card px-4 py-4 rounded-xl'>
                <div className='flex items-center gap-4'>
                    <div className=' px-3 py-3 rounded-xl flex items-center justify-center bg-accent'>
                        <Monitor fill='#ffff' />
                    </div>
                    <div className='flex flex-col '>
                        <h1 className='text-2xl font-bold'>General Settings</h1>
                        <p className='text-foreground'>Basic system preferences</p>
                    </div>
                </div>
                <div className='flex items-center gap-6'>
                    <div className='flex flex-col items-start'>
                        <p className='font-bold'>System Name</p>
                        <input className='bg-control hover:bg-control-hover border border-accent pl-3  py-2 flex items-start rounded-xl' value={'FakeOs'} readOnly />
                    </div>
                    <div className='flex flex-col items-start justify-center'>
                        <p className='font-bold'>Languages</p>
                        <div className='flex items-start gap-4 bg-control border border-accent hover:bg-control-hover px-3  py-2 rounded-xl'>
                            <Globe />
                            <p>English (Use) </p>
                            <ChevronDown />
                        </div>
                    </div>
                </div>

                <div className='flex   gap-4'>
                    <ToggleRight className='text-accent' size={40} />
                    <div className=''>
                        <h2 className='font-bold'>Auto Save</h2>
                        <p className='text-foreground'>Save changes automatically</p>
                    </div>

                </div>

                <div className='flex items-center justify-between'>
                    <div className='flex flex-col'>
                        <h1 className=' font-bold'>About FakeOS</h1>
                        <p>FakeOS v1.0.0 - Your personal operating in the browser</p>
                    </div>
                    <div className='flex items-center gap-2 border border-accent px-2 py-2 bg-control hover:bg-control-hover rounded-xl'>
                        <h1>Learn more </h1>
                        <MoveRight />
                    </div>
                </div>
            </div>

            <div className='w-full flex flex-col gap-7 bg-card px-4 py-4 rounded-xl'>
                <div className='flex items-center gap-4'>
                    <div className=' px-3 py-3 rounded-xl flex items-center justify-center bg-accent'>
                        <Palette className='text-transparent' fill='#ffff' />
                    </div>
                    <div className='flex flex-col '>
                        <h1 className='text-2xl font-bold'>General Settings</h1>
                        <p className='text-foreground'>Basic system preferences</p>
                    </div>
                </div>
                <div>
                    <h1>Theme</h1>
                    <div className='flex items-center justify-between '>
                        {darkCards.map((card) => (
                            <div key={card.mode} onClick={() => setThemeMode(card.mode)} className={`bg-control hover:bg-control-hover flex flex-col items-center justify-center rounded-xl px-6 w-50 py-3 ${themeMode == card.mode ? 'border-2 border-accent ' : ''}`}>
                                <p className={`${themeMode == card.mode ? "text-accent" : ""}`}>{card.icon}</p>
                                <p>{card.name}</p>
                            </div>
                        ))}
                    </div>
                </div>
                <div className='flex flex-col items-start gap-4'>
                    <hr className='w-full text-border' />
                    <h1>Accent Collors</h1>
                    <div className='grid grid-cols-8 gap-4'>

                        {collors.map((collor) => (
                            <button key={collor.name} onClick={() => setAccentColor(collor.name)} className={`w-8 h-8  rounded-full ${collor.color} ${accentColor === collor.name
                                ? 'ring-2 ring-white ring-offset-4 ring-offset-[#111827]'
                                : ''
                                }`}>

                            </button>
                        ))}
                    </div>
                </div>
            </div>
        </div >
    )
}

export default Cardsetting