import AppSidebar from "@/components/layout/app-sidebar";
import { MainLayoutChildrenProps } from "@/types/types";

export default function MainLayout({ children }: MainLayoutChildrenProps) {
    return (
        <div className="flex min-h-screen">
            <AppSidebar />
            <main className="flex-1">
                {children}
            </main>
        </div>
    )
}