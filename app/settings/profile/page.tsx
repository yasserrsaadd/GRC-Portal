'use client';

import { useAuth } from '@/context/auth-context';
import type { CurrentUser } from '@/lib/types';
import { AnimatePresence, motion } from 'framer-motion';
import { Loader2 } from 'lucide-react';
import { PasswordSection } from './_components/PasswordSection';
import { ProfileHeader } from './_components/ProfileHeader';
import { SecuritySection } from './_components/SecuritySection';

export default function ProfilePage() {
    const { user, isInitialized } = useAuth();

    const handleUpdateProfile = async (data: Partial<CurrentUser>) => {
        try {
            // TODO: Implement API call to update profile
            console.log('Updating profile:', data);

            // Example API call:
            // const response = await fetch('/api/user/profile', {
            //   method: 'PATCH',
            //   headers: { 'Content-Type': 'application/json' },
            //   body: JSON.stringify(data),
            // });
            // 
            // if (!response.ok) throw new Error('Failed to update profile');

            // For now, simulate success
            await new Promise((resolve) => setTimeout(resolve, 1000));

            // You might want to refresh the user data or update the context here
            console.log('Profile updated successfully');
        } catch (error) {
            console.error('Failed to update profile:', error);
            throw error;
        }
    };

    const handleChangePassword = async (data: {
        currentPassword: string;
        newPassword: string;
    }) => {
        try {
            // TODO: Implement API call to change password
            console.log('Changing password for user:', data);

            // Example API call:
            // const response = await fetch('/api/user/change-password', {
            //   method: 'POST',
            //   headers: { 'Content-Type': 'application/json' },
            //   body: JSON.stringify(data),
            // });
            // 
            // if (!response.ok) {
            //   const error = await response.json();
            //   throw new Error(error.message || 'Failed to change password');
            // }

            // For now, simulate success
            await new Promise((resolve) => setTimeout(resolve, 1000));

            console.log('Password changed successfully');
        } catch (error) {
            console.error('Failed to change password:', error);
            throw error;
        }
    };

    const handleToggleOtp = async (enabled: boolean) => {
        try {
            // TODO: Implement API call to toggle OTP
            console.log('Toggling OTP:', enabled);

            // Example API call:
            // const response = await fetch('/api/user/otp', {
            //   method: 'PATCH',
            //   headers: { 'Content-Type': 'application/json' },
            //   body: JSON.stringify({ enabled }),
            // });
            // 
            // if (!response.ok) throw new Error('Failed to update OTP settings');

            // For now, simulate success
            await new Promise((resolve) => setTimeout(resolve, 1000));

            console.log('OTP settings updated successfully');
        } catch (error) {
            console.error('Failed to toggle OTP:', error);
            throw error;
        }
    };

    if (!isInitialized) {
        return (
            <div className="flex h-full items-center justify-center">
                <Loader2 className="size-8 animate-spin text-muted-foreground" />
            </div>
        );
    }

    if (!user) {
        return (
            <div className="flex h-full items-center justify-center">
                <div className="text-center">
                    <h2 className="text-lg font-semibold">Not Authenticated</h2>
                    <p className="text-sm text-muted-foreground mt-1">
                        Please log in to view your profile.
                    </p>
                </div>
            </div>
        );
    }

    return (
        <div className="container pb-8 space-y-8 w-full h-auto">
            <AnimatePresence mode='popLayout' anchorX='left'>
                <motion.div animate={{ opacity: 1, x: 0 }} initial={{ opacity: 0, x: -10 }} exit={{ opacity: 0, x: 0 }} >
                    <div>
                        <h1 className="text-3xl font-bold tracking-tight">Profile Settings</h1>
                        <p className="text-muted-foreground mt-2">
                            Manage your account information and security settings
                        </p>
                    </div>

                    <div className="flex justify-center items-center">
                        <div className="space-y-6 py-4">
                            <ProfileHeader
                                user={user}
                            />

                            <PasswordSection />

                            <SecuritySection
                                isOtpEnabled={user.settings?.two_factor_authentication ?? false}
                                onToggleOtp={handleToggleOtp}
                            />
                        </div>
                    </div>
                </motion.div>
            </AnimatePresence>
        </div>
    );
}
