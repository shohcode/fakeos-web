import { Progress } from "@/components/ui/progress"
import { Astroid, FolderClosed, House, LogOut, Settings, User } from "lucide-react"

const navigationCard = [
    {
        icon: <House />,
        name: "Desktop"
    },
    {
        icon: <FolderClosed />,
        name: "Files"
    },
    {
        icon: <Settings />,
        name: "Settings"
    },
    {
        icon: <User />,
        name: "Profile"
    },
    {
        icon: <LogOut />,
        name: "Logout"
    },
]

function AppSidebar() {
    return (
        <div className='w-64 h-screen shrink-0 text-white border-r border-white/10 flex flex-col items-start justify-between bg-[#0D1117] pl-5 py-5'>
            <div className='flex flex-col items-start gap-8'>
                <div className="flex items-center gap-2">
                    <div className="grid grid-cols-2 gap-[3px] w-6 h-6 shrink-0">
                        <div className="rounded-[3px] bg-gradient-to-br from-sky-400 to-blue-600" />
                        <div className="rounded-[3px] bg-gradient-to-br from-sky-400 to-blue-600" />
                        <div className="rounded-[3px] bg-gradient-to-br from-sky-400 to-blue-600" />
                        <div className="rounded-[3px] bg-gradient-to-br from-sky-400 to-blue-600" />
                    </div>
                    <h1 className="text-xl font-semibold">FakeOS</h1>
                </div>
                <div className='flex flex-col gap-6'>
                    {navigationCard.map((card) => (

                        <div key={card.name} className="flex items-center gap-2">
                            {card.icon} <h1>{card.name}</h1>
                        </div>
                    ))}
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