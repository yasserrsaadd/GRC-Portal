'use client';

import * as React from 'react';

import { NavUser } from '@/components/nav-user';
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
// This is sample data
const data = {
  user: {
    name: 'shadcn',
    email: 'm@example.com',
    avatar: '/avatars/shadcn.jpg',
  },
};

import { GetStart, MenuSection } from '@/lib/constants/SideBarComponents';

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  // Note: I'm using state to show active item.
  // IRL you should use the url/router.
  const [activeItem, setActiveItem] = React.useState<MenuSection | null>(GetStart[0]);
  const { setOpen } = useSidebar();

  return (
    <Sidebar
      collapsible="icon"
      className="overflow-hidden *:data-[sidebar=sidebar]:flex-row"
      {...props}
    >
      {/* This is the first sidebar */}
      {/* We disable collapsible and adjust width to icon. */}
      {/* This will make the sidebar appear as icons. */}
      <Sidebar collapsible="none" className="w-[calc(var(--sidebar-width-icon)+10px)]! border-r">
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
                className="md:h-8 md:p-0 justify-center"
              >
                <Link href="/">
                  <div className="flex aspect-square size-8 items-center justify-center rounded-lg">
                    <Image src="/images/logo.png" alt="Logo" width={24} height={24} />
                  </div>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarHeader>
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupContent className="px-1.5 md:px-0">
              <SidebarMenu>
                {GetStart.map((item) => (
                  <SidebarMenuItem key={item.menuTitle}>
                    <SidebarMenuButton
                      tooltip={{
                        children: item.menuTitle,
                        hidden: false,
                      }}
                      onClick={() => {
                        setActiveItem(item);
                        setOpen(true);
                      }}
                      isActive={activeItem?.menuTitle === item.menuTitle}
                      className="px-2.5 md:px-2 justify-center"
                    >
                      <item.systemIcon color="" />
                      {/* <span>{item.menuTitle}</span> */}
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>
        <SidebarFooter>
          <NavUser user={data.user} />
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
            <SidebarTrigger className="-ml-1" />
            {/* <Label className="flex items-center gap-2 text-sm">
              <span>Unreads</span>
              <Switch className="shadow-none" />
            </Label> */}
          </div>
          {/* <SidebarInput placeholder="Type to search..." /> */}
        </SidebarHeader>
        <SidebarContent>
          <SidebarGroup className="px-0">
            <SidebarGroupContent className="p-2 flex flex-col items-start gap-2">
              {/* The links in the tabs */}

              {activeItem?.menuLinks.map((item) => (
                <Link
                  href={item.url}
                  key={item.title}
                  className="hover:bg-sidebar-accent hover:text-sidebar-accent-foreground flex p-2 text-sm whitespace-nowrap w-full"
                >
                  <div className="flex w-full">
                    <span className="text-[0.75em] text-nowrap">{item.title}</span>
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
