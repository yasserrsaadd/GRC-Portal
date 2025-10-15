'use client';

import { NavUser } from '@/components/nav-user';
import { ThemeToggle } from '@/components/theme-toggle';
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarTrigger,
  useSidebar,
} from '@/components/ui/sidebar';
import Image from 'next/image';
import Link from 'next/link';
import * as React from 'react';

// This is sample data
const data = {
  user: {
    name: 'Mohamed Ali',
    email: 'm@example.com',
    avatar: '/avatars/shadcn.jpg',
  },
};

import { GetStart } from '@/lib/constants/SideBarComponents';
import { useAuthStore } from '@/lib/stores/authStore';

function ClickLogo(e: React.MouseEvent<HTMLDivElement>) {
  // If not on home page, navigate to it
  if (window.location.pathname !== '/') {
    window.location.href = '/';
  }
  // Always prevent default to handle navigation ourselves
  e.preventDefault();
  return false;
}
export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  // Note: I'm using state to show active item.
  // IRL you should use the url/router.
  const [activeItem, setActiveItem] = React.useState<(typeof GetStart)[0] | null>(GetStart[0]);
  const { setOpen } = useSidebar();
  const { user } = useAuthStore();

  return (
    <Sidebar
      collapsible="icon"
      className="overflow-hidden *:data-[sidebar=sidebar]:flex-row"
      {...props}
    >
      {/* This is the first sidebar */}
      {/* We disable collapsible and adjust width to icon. */}
      {/* This will make the sidebar appear as icons. */}
      <Sidebar collapsible="none" className="w-[calc(var(--sidebar-width-icon)+25px)]! border-r">
        <SidebarHeader>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton
                onClick={() => {
                  setOpen(false);
                  setActiveItem(null);
                }}
                size="lg"
                asChild
                className="md:h-12 md:p-0 justify-center"
              >
                <div className='cursor-pointer' onClick={(e) => ClickLogo(e)}>
                  <div className="flex aspect-square size-15 items-center justify-center rounded-lg">
                    <Image src="/new-portal-logo.png" alt="Logo" className='max-w-[50%]' width={45} height={45} />
                  </div>
                </div>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarHeader>
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupContent className="px-1.5 md:px-0">
              <SidebarMenu>
                {GetStart.map((item) => (
                  <SidebarMenuItem key={item.menuTitle} className="my-2">
                    <SidebarMenuButton
                      data-cy={`nav-icon-${item.menuTitle.toLowerCase().replace(/\s+/g, '-')}`}
                      tooltip={{
                        children: item.menuTitle,
                        hidden: false,
                      }}
                      onClick={() => {
                        setActiveItem(item);
                        setOpen(true);
                      }}
                      isActive={activeItem?.menuTitle === item.menuTitle}
                      className="px-2.5 md:px-2 justify-center [&>svg]:!size-7"
                    >
                      <item.systemIcon color="" />
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>
        <SidebarFooter>
          <SidebarMenu>
            <SidebarMenuItem>
              <ThemeToggle />
            </SidebarMenuItem>
          </SidebarMenu>
          <NavUser user={user} />
        </SidebarFooter>
      </Sidebar>

      {/* This is the second sidebar */}
      {/* We disable collapsible and let it fill remaining space */}
      <Sidebar collapsible="none" className="hidden flex-1 md:flex">
        <SidebarHeader className="gap-3.5 border-b p-2 h-[50px]">
          <div className="flex w-full items-center justify-between">
            <div className="text-foreground text-base font-bold text-nowrap">
              {activeItem?.menuTitle}
            </div>
            <SidebarTrigger />
          </div>
        </SidebarHeader>
        <SidebarContent>
          <SidebarGroup className="px-0">
            <SidebarGroupContent className="p-2 flex flex-col items-start gap-2">
              {/* The links in the tabs */}

              {activeItem?.menuLinks.map((item) => (
                <Link
                  href={item.url}
                  key={item.title}
                  data-cy={`nav-link-${item.title.toLowerCase().replace(/\s+/g, '-')}`}
                  className="hover:bg-accent hover:text-on-accent flex p-2 text-sm whitespace-nowrap w-full"
                >
                  <div className="flex w-full">
                    <span className="text-[0.85em] text-nowrap">{item.title}</span>
                  </div>
                </Link>
              ))}
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
    </Sidebar>
  );
}
