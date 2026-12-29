import AppSidebar from "@/components/layout/app-sidebar";
import { MainLayoutChildrenProps } from "@/types/types";
import { Suspense } from "react";

export default function MainLayout({ children }: MainLayoutChildrenProps) {
    return (
        <div className="flex min-h-screen">
            <Suspense>

                <AppSidebar />
            </Suspense>
            <main className="flex-1">
                {children}
            </main>
        </div>
    )
}