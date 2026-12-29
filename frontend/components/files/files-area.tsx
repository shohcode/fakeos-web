import { ChevronDown, FolderClosed, LayoutGrid, Minus, Plus } from "lucide-react"
import { Progress } from "@/components/ui/progress"
import Link from "next/link"


function FilesArea() {
    const cards = [
        {
            id: "desktop",
            path: '/icons/desktop.png',
            name: 'Desktop',
            title: '2 items'
        },
        {
            id: "downloads",
            path: '/icons/downloads.png',
            name: 'Downloads',
            title: '5 items'
        },
        {
            id: "pictures",
            path: '/icons/pictures.png',
            name: 'Pictures',
            title: '12 items'
        },
        {
            id: "videos",
            path: '/icons/videos.png',
            name: 'Videos',
            title: '3 items'
        },
        {
            id: "documents",
            path: '/icons/documents.png',
            name: 'Documents',
            title: '8 items'
        },
        {
            id: "music",
            path: '/icons/music.png',
            name: 'Music',
            title: '6 items'
        },
        {
            id: "recycle-bin",
            path: '/icons/recycle-bin.png',
            name: 'Recycle Bin',
            title: '18 items'
        },
        {
            id: "wallpaper",
            path: '/icons/wallpaper.png',
            name: 'Wallpaper',
            title: '2.4 MB'
        },
        {
            id: "notes",
            path: '/icons/notes.png',
            name: 'Notes.tsx',
            title: '1.2 KB'
        },
        {
            id: "app",
            path: '/icons/app.png',
            name: 'app.py',
            title: '3.2 KB'
        },
    ]
    return (
        <div className="w-full flex flex-col gap-8 ">
            <div className="flex flex-col gap-4">
                <div className="flex items-center gap-4">
                    <ChevronDown />
                    <h2>My Files</h2>
                </div>
                <div className="grid grid-cols-5 gap-6 items-center justify-center ">
                    {cards.map((card) => (
                        <Link href={`/files/${card.id}`} key={card.id} className="flex flex-col items-center justify-center py-4 gap-4 bg-control hover:bg-control-hover rounded-lg">

                            <img
                                src={card.path}
                                alt={card.name}
                                className="w-28 h-28 object-contain"
                            />
                            <div className="flex flex-col itmes-center justify-center gap-2">
                                <h1>{card.name}</h1>
                                <p>{card.title}</p>

                            </div>
                        </Link>
                    ))}
                </div>
            </div>

            <div className="w-full flex items-center justify-between border border-border rounded-xl px-4 py-3 mt-8">

                <div className="flex items-center gap-3 shrink-0">
                    <FolderClosed className="w-6 h-6 text-accent fill-accent" />
                    <p className="text-sm text-gray-300">
                        9 items <span className="mx-1">•</span> 2.5 GB used
                    </p>
                </div>


                <div className="flex items-center gap-3 w-[40%]">
                    <Minus className="w-4 h-4 text-foreground shrink-0" />
                    <Progress value={40} />
                    <Plus className="w-4 h-4 text-foreground shrink-0" />
                </div>

                <div className="ml-4">

                    <LayoutGrid className="text-foreground" />

                </div>

            </div>
        </div>
    )
}

export default FilesArea