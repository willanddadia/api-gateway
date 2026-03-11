'use client';

import { SidebarProvider, SidebarTrigger } from "@will-and/design-system";
import { AppSidebar } from "@/components/Sidebar";

export function ClientLayout({ children }: { children: React.ReactNode }) {
    return (
        <SidebarProvider>
            <AppSidebar />
            <main className="flex-1 overflow-auto p-6">
                <div className="mb-4">
                    <SidebarTrigger />
                </div>
                <div className="max-w-[28rem] mx-auto">
                    {children}
                </div>
            </main>
        </SidebarProvider>
    );
}
