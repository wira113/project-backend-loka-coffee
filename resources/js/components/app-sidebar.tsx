import { Link, usePage } from '@inertiajs/react';
import {
    BookOpen,
    FolderGit2,
    LayoutGrid,
    ShieldCheck,
    Tag,
    Coffee,
    Calendar,
    Layout,
    Package,
    ClipboardList,
    Ticket,
    FileText,
    MessageSquare,
} from 'lucide-react';
import AppLogo from '@/components/app-logo';
import { NavFooter } from '@/components/nav-footer';
import { NavMain } from '@/components/nav-main';
import { NavUser } from '@/components/nav-user';

import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
} from '@/components/ui/sidebar';
import { dashboard } from '@/routes';
import type { NavItem } from '@/types';

export function AppSidebar() {
    const page = usePage();
    const dashboardUrl = dashboard();

    const user = page.props.auth.user;
    const isAdmin = user?.role === 'admin';

    const mainNavItems: NavItem[] = [];

    mainNavItems.push({
        title: 'Admin Dashboard',
        href: '/admin/dashboard',
        icon: LayoutGrid,
    });
    mainNavItems.push({
        title: 'Categories',
        href: '/admin/categories',
        icon: Tag,
    });
    mainNavItems.push({
        title: 'Products',
        href: '/admin/products',
        icon: Coffee,
    });
    mainNavItems.push({
        title: 'Product Reviews',
        href: '/admin/product-reviews',
        icon: MessageSquare,
    });
    mainNavItems.push({
        title: 'Bookings',
        href: '/admin/bookings',
        icon: Calendar,
    });
    mainNavItems.push({
        title: 'Seats',
        href: '/admin/seats',
        icon: Layout,
    });
    mainNavItems.push({
        title: 'Booking Packages',
        href: '/admin/booking-packages',
        icon: Package,
    });
    mainNavItems.push({
        title: 'Orders',
        href: '/admin/orders',
        icon: ClipboardList,
    });
    mainNavItems.push({
        title: 'Discounts',
        href: '/admin/discounts',
        icon: Ticket,
    });
    mainNavItems.push({
        title: 'Blog Posts',
        href: '/admin/blog-posts',
        icon: FileText,
    });

    return (
        <Sidebar collapsible="icon" variant="inset">
            <SidebarHeader>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton size="lg" asChild>
                            <Link href={dashboardUrl} prefetch>
                                <AppLogo />
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarHeader>

            <SidebarContent>
                <NavMain items={mainNavItems} />
            </SidebarContent>

            <SidebarFooter>
                <NavUser />
            </SidebarFooter>
        </Sidebar>
    );
}
