import { ArrowLeft, ArrowRight, ChevronDown, Download, File, FolderClosed, House, Image, LayoutGrid, List, Minus, Music, Plus, RotateCw, Square, Trash, Video, X } from 'lucide-react'
import type { ReactNode } from 'react'

type CardIconsAreaProps = {
    id: number
    icon: ReactNode
    name: string
}

function DesktopArea() {
    const cardIcons: CardIconsAreaProps[] = [
        {
            id: 1,
            icon: <House />,
            name: "Home"
        },
        {
            id: 2,
            icon: <File />,
            name: "Documents"
        },
        {
            id: 3,
            icon: <Image />,
            name: "Pictures"
        },
        {
            id: 4,
            icon: <Download />,
            name: "Downloads"
        },
        {
            id: 5,
            icon: <Music />,
            name: "Music"
        },
        {
            id: 6,
            icon: <Video />,
            name: "Video"
        },
        {
            id: 7,
            icon: <Trash />,
            name: "Trash"
        },

    ]
    return (
        <div className="w-full border-2 border-white/10 rounded-lg bg-[#0D1117]">
            <div className="px-2 py-2">
                <div className='flex items-start justify-between border-b-2 border-white/10 py-3'>
                    <div className='flex items-center gap-2'>
                        <FolderClosed fill='#3B82F6' className='text-accent' size={35} />
                        <h1 className='text-2xl'>Files</h1>
                    </div>
                    <div className='flex gap-4'>
                        <Minus />
                        <Square />
                        <X />

                    </div>

                </div>
                <div className='flex gap-4 py-4'>
                    <div className='flex flex-col gap-4 pr-4 border-r-2 border-white/10'>
                        {cardIcons.map((card) => (
                            <div className='flex items-center gap-2' key={card.id}>
                                {card.icon}
                                <h1>{card.name}</h1>
                            </div>
                        ))}
                    </div>
                    <div>
                        <div className='flex items-start gap-6'>
                            <div className='flex items-center gap-6 bg-[#272737] px-2 py-2 rounded-lg'>
                                <div className='flex items-center gap-2'>
                                    <ArrowLeft />
                                    <ArrowRight />
                                </div>
                                <RotateCw />
                            </div>
                            <div className='w-80 flex items-center gap-6 bg-[#272737] px-2 py-2 rounded-lg'>
                                <FolderClosed />
                                <h1>Home</h1>
                            </div>
                            <div className='flex items-center gap-4 bg-[#272737] px-2 py-2 rounded-lg'>
                                <LayoutGrid />
                                <List />
                            </div>
                            <div className='flex items-center gap-4 bg-accent px-2 py-2 rounded-lg'>
                                <Plus />
                                <h1>New</h1>
                                <ChevronDown />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default DesktopArea