'use client'
import { Progress } from "@/components/ui/progress"
import { Astroid, FolderClosed, House, LogOut, Settings, User } from "lucide-react"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"



function AppSidebar() {
    const pathname = usePathname()

    const router = useRouter()
    const navigationCard = [
        {
            icon: <House strokeWidth={2} />,
            name: "Desktop",
            href: "/desktop",

        },
        {
            icon: <FolderClosed strokeWidth={2} />,
            name: "Files",
            href: "/files"
        },
        {
            icon: <Settings strokeWidth={2} />,
            name: "Settings",
            href: "/settings",

        },
        {
            icon: <User strokeWidth={2} />,
            name: "Profile",
            href: "/profile",

        }
        // {
        //     icon: ,
        //     name: "Logout",
        //     href: '/logout',
        // },
    ]
    return (
        <div className='w-64 h-screen shrink-0 text-foreground border-r border-border flex flex-col items-start justify-between bg-background px-1 '>
            <div className='w-full flex flex-col items-start gap-8'>
                <div className="  flex items-center gap-2 py-8 px-4">
                    <div className="grid grid-cols-2 gap-0.75 w-8 h-8 shrink-0">
                        <div className="rounded-[3px] bg-accent" />
                        <div className="rounded-[3px] bg-accent opacity-80" />
                        <div className="rounded-[3px] bg-accent opacity-60" />
                        <div className="rounded-[3px] bg-accent opacity-90" />
                    </div>
                    <h1 className="text-2xl font-bold">FakeOS</h1>
                </div>
                <div className='w-full flex flex-col gap-6'>
                    {navigationCard.map((card) => {
                        return (


                            <Link href={card.href} key={card.name} className={`flex items-center gap-2 px-2 py-2 rounded-lg   ${pathname === card.href ? 'bg-accent  text-foreground' : 'text-foreground hover:bg-control-hover'}`}>
                                {card.icon} <h1>{card.name}</h1>
                            </Link>

                        )
                    })}
                    <div className="flex items-center gap-2 px-2 py-2 rounded-lg text-foreground hover:bg-red-400 hover:text-red-700 transition cursor-pointer">
                        <LogOut />
                        <button onClick={() => {
                            localStorage.removeItem('isAuthenticated')
                            localStorage.removeItem('user')
                            localStorage.removeItem('token')
                            router.push('/login')
                        }}>LogOut</button>
                    </div>
                    <hr className="w-full  text-border" />

                </div>
            </div>

            <div className="flex flex-col items-start gap-4">
                <div className="flex flex-col items-center">
                    <div className="flex items-center">
                        <h1>Storage</h1>
                        <div className="flex flex-col">
                            <h1>2.4/10 gb</h1>
                            24%
                        </div>
                    </div>
                    <Progress value={24} />
                </div>
                <div className="flex items-center gap-4">
                    <Astroid />
                    <div className="flex flex-col items-start gap-2">
                        <h1>FakeOs</h1>
                        <p>Your personal Os <br /> in the browser</p>
                    </div>
                </div>

            </div>

        </div>
    )
}

export default AppSidebar