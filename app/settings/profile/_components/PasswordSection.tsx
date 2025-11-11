'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { Check, Eye, EyeOff } from 'lucide-react';
import { useRouter } from 'next/navigation';
import type { FormEvent } from 'react';
import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Spinner as LoadingSpinner } from "@/components/ui/spinner";
import { Requests } from '@/lib/api';

// Password Requirement Component with animated strikethrough
function PasswordRequirement({ label, met }: { label: string; met: boolean }) {
    return (
        <div className="flex items-center gap-3 relative">
            <div
                className={`flex items-center justify-center size-5 rounded-full border-2 transition-all duration-300 ${met
                    ? 'border-emerald-500 bg-emerald-500'
                    : 'border-slate-300 dark:border-slate-600 bg-transparent'
                    }`}
            >
                <Check
                    className={`size-3 text-white transition-all duration-300 ${met ? 'scale-100 opacity-100' : 'scale-0 opacity-0'
                        }`}
                />
            </div>
            <span
                className={`text-sm relative transition-colors duration-300 ${met ? 'text-emerald-600 dark:text-emerald-400' : 'text-slate-600 dark:text-slate-400'
                    }`}
            >
                {label}
                {met && (
                    <span
                        className="absolute left-0 top-1/2 h-[2px] bg-emerald-500 animate-strikethrough"
                        style={{
                            width: '100%',
                            animation: 'strikethrough 0.3s ease-out forwards'
                        }}
                    />
                )}
            </span>
            <style jsx>{`
                @keyframes strikethrough {
                    from {
                        width: 0%;
                    }
                    to {
                        width: 100%;
                    }
                }
                .animate-strikethrough {
                    animation: strikethrough 0.3s ease-out forwards;
                }
            `}</style>
        </div>
    );
}

export function PasswordSection() {
    const [currentPassword, setCurrentPassword] = useState('');
    const [newPassword, setNewPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [showCurrentPassword, setShowCurrentPassword] = useState(false);
    const [showNewPassword, setShowNewPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [isChanging, setIsChanging] = useState(false);
    const [errors, setErrors] = useState<{
        currentPassword?: string;
        newPassword?: string;
        confirmPassword?: string;
    }>({});
    const router = useRouter();

    useEffect(() => {
        if (newPassword) {
            validateNewPassword();
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [newPassword]);

    useEffect(() => {
        if (confirmPassword) {
            validateConfirmPassword();
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [confirmPassword]);

    useEffect(() => {
        if (currentPassword === '' && newPassword === '' && confirmPassword === '') {
            setErrors({});
        }
    }, [currentPassword, newPassword, confirmPassword]);

    const isPasswordValid = () => {
        return (
            newPassword.length >= 8 &&
            /[A-Z]/.test(newPassword) &&
            /[a-z]/.test(newPassword) &&
            /\d/.test(newPassword)
        );
    };

    const validateForm = () => {
        const newErrors: typeof errors = {};

        if (!currentPassword) {
            newErrors.currentPassword = 'Current password is required';
        }

        if (!newPassword) {
            newErrors.newPassword = 'New password is required';
        } else if (newPassword.length < 8) {
            newErrors.newPassword = 'Password must be at least 8 characters';
        } else if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(newPassword)) {
            newErrors.newPassword =
                'Password must contain uppercase, lowercase, and number';
        }

        if (!confirmPassword) {
            newErrors.confirmPassword = 'Please confirm your password';
        } else if (newPassword !== confirmPassword) {
            newErrors.confirmPassword = 'Passwords do not match';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };
    const validateNewPassword = () => {
        const newErrors: typeof errors = {};
        console.log('Validating new password:', newPassword);

        if (!newPassword) {
            newErrors.newPassword = 'New password is required';
        } else if (newPassword.length < 8) {
            newErrors.newPassword = 'Password must be at least 8 characters';
        } else if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(newPassword)) {
            newErrors.newPassword =
                'Password must contain uppercase, lowercase, and number';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const validateConfirmPassword = () => {
        const newErrors: typeof errors = {};
        if (!confirmPassword) {
            newErrors.confirmPassword = 'Please confirm your password';
        } else if (newPassword !== confirmPassword) {
            newErrors.confirmPassword = 'Passwords do not match';
        }

        setErrors({ ...errors, ...newErrors });
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();

        if (!validateForm()) return;

        setIsChanging(true);
        try {

            const res = await Requests.Auth.updateUserPassword(currentPassword, newPassword);
            if (!res.success) {
                throw new Error(res.error || 'Failed to change password');
            }
            // Reset form on success
            setCurrentPassword('');
            setNewPassword('');
            setConfirmPassword('');
            setErrors({});
            router.replace("/");

        } catch (error: any) {
            setErrors({
                currentPassword: error.message || 'Failed to change password. Please try again.',
            });
        } finally {
            setIsChanging(false);
        }
    };

    return (
        <Card>
            <CardHeader>
                <CardTitle>Change Password</CardTitle>
                <CardDescription>
                    Update your password to keep your account secure
                </CardDescription>
            </CardHeader>
            <CardContent>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="space-y-2">
                        <Label htmlFor="current-password">Current Password</Label>
                        <div className="relative">
                            <Input
                                id="current-password"
                                type={showCurrentPassword ? 'text' : 'password'}
                                value={currentPassword}
                                onChange={(e) => {
                                    setCurrentPassword(e.target.value);
                                    setErrors((prev) => ({ ...prev, currentPassword: undefined }));
                                }}
                                placeholder="Enter current password"
                                className="pr-10"
                                aria-invalid={!!errors.currentPassword}
                            />
                            <button
                                type="button"
                                onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                                aria-label={showCurrentPassword ? 'Hide password' : 'Show password'}
                            >
                                {showCurrentPassword ? (
                                    <EyeOff className="size-4" />
                                ) : (
                                    <Eye className="size-4" />
                                )}
                            </button>
                        </div>
                        {errors.currentPassword && (
                            <p className="text-sm text-danger">{errors.currentPassword}</p>
                        )}
                    </div>

                    <div className="space-y-2">
                        {/* Password Requirements Indicator */}
                        <AnimatePresence mode="wait">
                            {newPassword && (
                                <motion.div
                                    key="password-requirements"
                                    initial={{ opacity: 0, height: 0, marginBottom: 0 }}
                                    animate={{
                                        opacity: 1,
                                        height: 'auto',
                                        marginBottom: 12,
                                        transition: {
                                            duration: 0.3,
                                            ease: 'easeOut'
                                        }
                                    }}
                                    exit={{
                                        opacity: 0,
                                        height: 0,
                                        marginBottom: 0,
                                        transition: {
                                            duration: 0.25,
                                            ease: 'easeIn'
                                        }
                                    }}
                                    className="overflow-hidden"
                                >
                                    <div className="space-y-2 rounded-lg bg-slate-50 dark:bg-slate-900/30 p-4 border border-slate-200 dark:border-slate-800">
                                        <p className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-3">
                                            Password Requirements:
                                        </p>
                                        <PasswordRequirement
                                            label="At least 8 characters"
                                            met={newPassword.length >= 8}
                                        />
                                        <PasswordRequirement
                                            label="Contains uppercase letter (A-Z)"
                                            met={/[A-Z]/.test(newPassword)}
                                        />
                                        <PasswordRequirement
                                            label="Contains lowercase letter (a-z)"
                                            met={/[a-z]/.test(newPassword)}
                                        />
                                        <PasswordRequirement
                                            label="Contains number (0-9)"
                                            met={/\d/.test(newPassword)}
                                        />
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>

                        <Label htmlFor="new-password">New Password</Label>
                        <div className="relative">
                            <Input
                                id="new-password"
                                type={showNewPassword ? 'text' : 'password'}
                                value={newPassword}
                                onChange={(e) => {
                                    setNewPassword(e.target.value);
                                    setErrors((prev) => ({ ...prev, newPassword: undefined }));
                                }}
                                onBlur={() => {
                                    if (newPassword && !isPasswordValid()) {
                                        setErrors((prev) => ({ ...prev, newPassword: 'Please meet all password requirements' }));
                                    }
                                }}
                                placeholder="Enter new password"
                                className={`pr-10 transition-colors ${newPassword
                                    ? isPasswordValid()
                                        ? 'border-emerald-500 focus-visible:border-emerald-500 focus-visible:ring-emerald-500/50'
                                        : 'border-red-500 focus-visible:border-red-500 focus-visible:ring-red-500/50'
                                    : ''
                                    }`}
                                aria-invalid={!!errors.newPassword}
                            />
                            <button
                                type="button"
                                onClick={() => setShowNewPassword(!showNewPassword)}
                                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                                aria-label={showNewPassword ? 'Hide password' : 'Show password'}
                            >
                                {showNewPassword ? (
                                    <EyeOff className="size-4" />
                                ) : (
                                    <Eye className="size-4" />
                                )}
                            </button>
                        </div>



                        {errors.newPassword && (
                            <p className="text-sm text-danger">{errors.newPassword}</p>
                        )}
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="confirm-password">Confirm New Password</Label>
                        <div className="relative">
                            <Input
                                id="confirm-password"
                                type={showConfirmPassword ? 'text' : 'password'}
                                value={confirmPassword}
                                onChange={(e) => {
                                    setConfirmPassword(e.target.value);
                                    setErrors((prev) => ({ ...prev, confirmPassword: undefined }));
                                }}
                                placeholder="Confirm new password"
                                className="pr-10"
                                aria-invalid={!!errors.confirmPassword}
                            />
                            <button
                                type="button"
                                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                                aria-label={showConfirmPassword ? 'Hide password' : 'Show password'}
                            >
                                {showConfirmPassword ? (
                                    <EyeOff className="size-4" />
                                ) : (
                                    <Eye className="size-4" />
                                )}
                            </button>
                        </div>
                        {errors.confirmPassword && (
                            <p className="text-sm text-danger">{errors.confirmPassword}</p>
                        )}
                    </div>

                    <div className="flex justify-end pt-4">
                        <Button type="submit" disabled={isChanging} className="min-w-32">
                            {isChanging ? (
                                <>
                                    <LoadingSpinner />
                                    Changing...
                                </>
                            ) : (
                                'Change Password'
                            )}
                        </Button>
                    </div>
                </form>
            </CardContent>
        </Card>
    );
}
