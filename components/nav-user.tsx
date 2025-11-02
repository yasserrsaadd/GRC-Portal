'use client';

import { motion } from 'framer-motion';
import { BadgeCheck, Bell, LogOut, Sparkles } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { IoSettingsOutline } from 'react-icons/io5';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/core/avatar/avatar';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from '@/components/ui/sidebar';
import Requests from '@/lib/api';
import type { CurrentUser } from '@/lib/types/user.types';

export function NavUser({
  user,
}: {
  user: CurrentUser | null;
}) {
  const [isSuperAdmin, setIsSuperAdmin] = useState(user?.roles.some(role => role.name === "Platform Admin") || false);
  // const [isCompanyAdmin, setIsCompanyAdmin] = useState(false);
  const router = useRouter();
  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <SidebarMenuButton
              size="lg"
              className="hover:bg-transparent md:h-8 md:p-0 flex justify-center"
            >
              <Avatar className="h-8 w-8 rounded-full">
                <AvatarImage src={user?.profile_image || '/avatars/shadcn.jpg'} alt={user?.name || 'User'} />
                <AvatarFallback className="rounded-lg">MA</AvatarFallback>
              </Avatar>
            </SidebarMenuButton>
          </DropdownMenuTrigger>
          <DropdownMenuContent 
            className="w-(--radix-dropdown-menu-trigger-width) min-w-56 rounded-lg bg-bg-dark border border-border"
            side={'right'}
            align="end"
            sideOffset={4}
          >
            <motion.div animate={{ opacity: 1 , x:0 }} initial={{ opacity: 0 , x:-10}} exit={{ opacity: 0 , x:0}} >
              <DropdownMenuLabel className="p-0 font-normal">
                <div className="flex items-center gap-2 px-1 py-1.5 text-left text-sm">
                  <Avatar className="h-8 w-8 rounded-lg">
                    <AvatarImage src={user?.profile_image || '/avatars/shadcn.jpg'} alt={user?.name || 'User'} />
                    <AvatarFallback className="rounded-lg">MA</AvatarFallback>
                  </Avatar>
                  <div className="grid flex-1 text-left text-sm leading-tight">
                    <span className="truncate font-medium">{user?.name || 'User'}</span>
                    <span className="truncate text-xs">{user?.email || 'User@user.com'}</span>
                  </div>
                </div>
              </DropdownMenuLabel>
              {isSuperAdmin && (<>
                <DropdownMenuSeparator />
                <DropdownMenuGroup>
                  <DropdownMenuItem onClick={() => router.push('/platform-administration')}>
                    <Sparkles />
                    Platform Administration
                  </DropdownMenuItem>
                </DropdownMenuGroup>
                <DropdownMenuSeparator /> </>)}
              <DropdownMenuGroup>
                <DropdownMenuItem onClick={() => router.push('/settings')}>
                  <IoSettingsOutline />
                  company settings
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => router.push('/settings/profile')}>
                  <BadgeCheck />
                  Account
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <Bell />
                  Notifications
                </DropdownMenuItem>
              </DropdownMenuGroup>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={() => Requests.Auth.logout()}>
                <LogOut />
                Log out
              </DropdownMenuItem>
            </motion.div>
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarMenuItem>
    </SidebarMenu>
  );
}
