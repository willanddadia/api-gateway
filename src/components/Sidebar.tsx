'use client';

import * as React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
    Facebook,
    CreditCard,
    QrCode,
    Settings,
    LayoutDashboard,
} from 'lucide-react';
import {
    Sidebar,
    SidebarContent,
    SidebarGroup,
    SidebarGroupLabel,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
    SidebarHeader,
} from '@will-and/design-system';

const navItems = [
    {
        title: 'Meta (Instagram)',
        href: '/meta',
        icon: Facebook,
    },
    {
        title: 'Maya API',
        href: '/maya',
        icon: CreditCard,
    },
    {
        title: 'PayMongo API',
        href: '/paymongo',
        icon: QrCode,
    },
];

export function AppSidebar() {
    const pathname = usePathname();

    return (
        <div className="border-r border-r-black flex h-full">
            <Sidebar variant="sidebar" collapsible="icon">
                <SidebarHeader>
                    <div className="p-4 border-b flex items-center gap-2 font-bold text-lg overflow-hidden whitespace-nowrap">
                        <LayoutDashboard className="w-5 h-5 shrink-0" />
                        <span className="group-data-[collapsible=icon]:hidden">Tester</span>
                    </div>
                </SidebarHeader>
                <SidebarContent>
                    <SidebarGroup>
                        <SidebarGroupLabel>Playgrounds</SidebarGroupLabel>
                        <SidebarMenu>
                            {navItems.map((item) => (
                                <SidebarMenuItem key={item.href}>
                                    <SidebarMenuButton
                                        asChild
                                        isActive={pathname === item.href}
                                        tooltip={item.title}
                                    >
                                        <Link href={item.href}>
                                            <item.icon className="w-4 h-4" />
                                            <span>{item.title}</span>
                                        </Link>
                                    </SidebarMenuButton>
                                </SidebarMenuItem>
                            ))}
                        </SidebarMenu>
                    </SidebarGroup>
                </SidebarContent>
            </Sidebar>
        </div>
    );
}
