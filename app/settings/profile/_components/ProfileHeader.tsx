'use client';

import { Camera, Loader2 } from 'lucide-react';
import type { ChangeEvent } from 'react';
import { useEffect, useRef, useState } from 'react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import Requests from '@/lib/api';
import type { CurrentUser } from '@/lib/types';

interface ProfileHeaderProps {
    user: CurrentUser;
}

export function ProfileHeader({ user }: ProfileHeaderProps) {
    const [name, setName] = useState(user.name);
    const [country, setCountry] = useState(user.country);
    const [profileImage, setProfileImage] = useState(user.profile_image);
    const [updatedImageFile, setUpdatedImageFile] = useState<File | null>(null);
    const [isUploading, setIsUploading] = useState(false);
    const [loadingUpdateUserdata, setLoadingUpdateUserdata] = useState(false);
    const [isUpdating, setIsUpdating] = useState(false);
    const fileInputRef = useRef<HTMLInputElement>(null);
    const [errors, setErrors] = useState<{
        userDataErrors?: string;
        imageErrors?: string;
    }>({});

    useEffect(() => {
        let loading = false;

        if (isUploading) loading = true;
        if (loadingUpdateUserdata) loading = true;

        if (errors.imageErrors || errors.userDataErrors) {
            setIsUpdating(false);
        } else {
            setIsUpdating(loading);
        }

    }, [isUploading, loadingUpdateUserdata]);

    const getInitials = (name: string) => {
        return name
            .split(' ')
            .map((n) => n[0])
            .join('')
            .toUpperCase()
            .slice(0, 2);
    };

    const handleImageChange = async (e: ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        // Validate file type
        if (!file.type.startsWith('image/')) {
            alert('Please select an image file');
            return;
        }

        // Validate file size (max 1MB)
        if (file.size > 1 * 1024 * 1024) {
            setErrors((prev) => ({ ...prev, imageErrors: 'Image size should be less than 1MB' }));
            return;
        }
        setUpdatedImageFile(file);

        try {
            // Create a preview URL
            const imageUrl = URL.createObjectURL(file);
            setProfileImage(imageUrl);
        } catch (error) {
            console.error('Failed to upload image:', error);
            alert('Failed to upload image. Please try again.');
        } finally {
            setIsUploading(false);
            setErrors((prev) => ({ ...prev, imageErrors: undefined }));
        }
    };

    const handleSaveChanges = async () => {
        try {
            setLoadingUpdateUserdata(true);
            if (profileImage !== user.profile_image) {
                setIsUploading(true);
                const res = await Requests.Auth.updateUserImage(updatedImageFile as Blob);
                if (res.error) {
                    setErrors((prev) => ({ ...prev, imageErrors: res.error }));
                }
                setProfileImage(res.data.user.profile_image);
                setIsUploading(false);
            }
            if (name !== user.name || country !== user.country) {
                const res = await Requests.Auth.updateUserData(name, country);
                if (res.error) {
                    setErrors((prev) => ({ ...prev, userDataErrors: res.error }));
                    throw new Error(res.error);
                }
            }

        } catch (error) {
            console.error('Failed to update profile:', error);
        } finally {
            setIsUploading(false);
            setUpdatedImageFile(null);
            setLoadingUpdateUserdata(false);
        }
    };

    const hasChanges =
        name !== user.name ||
        country !== user.country ||
        profileImage !== user.profile_image;

    console.log(profileImage, user.profile_image);

    return (
        <Card>
            <CardHeader>
                <CardTitle>Profile Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
                <div>{errors.userDataErrors && <p className="text-red-500">{errors.userDataErrors}</p>}</div>
                <div>{errors.imageErrors && <p className="text-red-500">{errors.imageErrors}</p>}</div>
                {/* Profile Image Section */}
                <div className="flex items-center gap-6">
                    <div className="relative">
                        <Avatar className="size-24">
                            <AvatarImage src={profileImage || undefined} alt={user.name} className='object-cover' />
                            <AvatarFallback className="text-2xl">{getInitials(user.name)}</AvatarFallback>
                        </Avatar>
                        <button
                            type="button"
                            onClick={() => fileInputRef.current?.click()}
                            disabled={isUploading}
                            className="absolute bottom-0 right-0 rounded-full bg-primary p-2 text-white shadow-lg hover:bg-primary-hover disabled:opacity-50"
                            aria-label="Change profile picture"
                        >
                            {isUploading ? (
                                <Loader2 className="size-4 animate-spin" />
                            ) : (
                                <Camera className="size-4" />
                            )}
                        </button>
                        <input
                            ref={fileInputRef}
                            type="file"
                            accept="image/*"
                            className="hidden"
                            onChange={handleImageChange}
                        />
                    </div>
                    <div>
                        <h3 className="text-lg font-semibold">{user.name}</h3>
                        <p className="text-sm text-muted-foreground">{user.email}</p>
                        <p className="text-xs text-muted-foreground mt-1">
                            {user.roles.map((role) => role.name).join(', ')}
                        </p>
                    </div>
                </div>

                {/* Editable Fields */}
                <div className="grid gap-4 md:grid-cols-2">
                    <div className="space-y-2">
                        <Label htmlFor="name">Full Name</Label>
                        <Input
                            id="name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="Enter your name"
                        />
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="email">Email</Label>
                        <Input id="email" value={user.email} disabled className="opacity-60" />
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="country">Country</Label>
                        <Input
                            id="country"
                            value={country}
                            onChange={(e) => setCountry(e.target.value)}
                            placeholder="Enter your country"
                        />
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="company">Company Name</Label>
                        <Input
                            id="company"
                            value={user.organization.name}
                            disabled
                            className="opacity-60"
                        />
                    </div>
                </div>

                {/* Roles Section (Read-only) */}
                <div className="space-y-2">
                    <Label>Roles</Label>
                    <div className="flex flex-wrap gap-2">
                        {user.roles.map((role) => (
                            <span
                                key={role.id}
                                className="inline-flex items-center rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary"
                            >
                                {role.name}
                            </span>
                        ))}
                    </div>
                </div>

                {/* Save Button */}
                {hasChanges && (
                    <div className="flex justify-end pt-4">
                        <Button
                            onClick={handleSaveChanges}
                            disabled={isUpdating}
                            className="min-w-32"
                        >
                            {isUpdating ? (
                                <>
                                    <Loader2 className="size-4 animate-spin" />
                                    Saving...
                                </>
                            ) : (
                                'Save Changes'
                            )}
                        </Button>
                    </div>
                )}
            </CardContent>
        </Card>
    );
}
