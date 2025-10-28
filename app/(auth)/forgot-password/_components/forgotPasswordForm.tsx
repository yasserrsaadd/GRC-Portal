'use client';
import { Button } from "@/components/ui/button";
import {
    Carousel,
    CarouselContent,
    CarouselItem, type CarouselApi
} from "@/components/ui/carousel";
import { Input } from "@/components/ui/input";
import {
    InputOTP,
    InputOTPGroup,
    InputOTPSlot,
} from "@/components/ui/input-otp";
import { AnimatePresence, motion, type Variants } from 'framer-motion';
import { ArrowLeft, Check, Eye, EyeOff, LockIcon } from "lucide-react";
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useState, type FormEvent } from 'react';
import { useForm } from "react-hook-form";
import { HiOutlineEnvelope } from "react-icons/hi2";

import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormMessage
} from "@/components/ui/form";

import { Label } from "@/components/ui/label";
import { Spinner as LoadingSpinner } from "@/components/ui/spinner";
import Requests from "@/lib/api";
import { zodResolver } from "@hookform/resolvers/zod";
import { AiFillCheckCircle } from "react-icons/ai";
import z from "zod";

const FormSchema = z.object({
    pin: z.string().min(6, {
        message: "Your one-time password must be 6 characters.",
    }),
})

export default function ForgotPasswordForm() {
    const [carouselApi, setCarouselApi] = useState<CarouselApi>();
    const [email, setEmail] = useState('');
    const [emailLoading, setEmailLoading] = useState(false);
    const [newPasswordloading, setNewPasswordloading] = useState(false);
    const [otpLoading, setOtpLoading] = useState(false);
    const [otpToken, setOtpToken] = useState('');
    const router = useRouter();
    const [newPassword, setNewPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [showNewPassword, setShowNewPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const [errors, setErrors] = useState<{
        verifyEmail?: string;
        otp?: string;
        newPassword?: string;
        confirmPassword?: string;
    }>({});
    const form = useForm<z.infer<typeof FormSchema>>({
        resolver: zodResolver(FormSchema),
        defaultValues: {
            pin: "",
        },
    })
    const formVariants: Variants = {
        hidden: { opacity: 0, y: 30, scale: 0.98 },
        visible: {
            opacity: 1,
            y: 0,
            scale: 1,
            transition: {
                duration: 0.35,
                ease: 'easeOut',
                staggerChildren: 0.08,
                when: "beforeChildren"
            },
        },
        exit: {
            opacity: 0,
            y: -20,
            scale: 1.02,
            transition: {
                duration: 0.25
            }
        },
    };
    const isPasswordValid = () => {
        return (
            newPassword.length >= 8 &&
            /[A-Z]/.test(newPassword) &&
            /[a-z]/.test(newPassword) &&
            /\d/.test(newPassword)
        );
    };
    const VerifyEmail = async () => {
        // Your email verification logic here
        setEmailLoading(true);
        const res = await Requests.Auth.forgotPassword(email);
        setEmailLoading(false);
        if (!res.success) {
            setErrors((prev) => ({ ...prev, verifyEmail: res.error || 'Failed to send reset password email' }));
            return;
        }
        carouselApi?.scrollNext();
    };
    async function onSubmit(data: z.infer<typeof FormSchema>) {
        console.log("OTP Submitted: ", data);
        setOtpLoading(true);
        const res = await Requests.Auth.resetPasswordOTP(email, data.pin);
        setOtpLoading(false);
        if (!res.success) {
            setErrors((prev) => ({ ...prev, otp: res.error || 'Failed to verify OTP' }));
            return;
        }
        setOtpToken(res.data.token);
        carouselApi?.scrollNext();
    }
    async function OnSubmitSetNewPassword(e: FormEvent) {
        e.preventDefault();
        console.log("New Password Submitted: ", e.target);
        setNewPasswordloading(true);
        const res = await Requests.Auth.resetPassword(email, newPassword, otpToken);
        setNewPasswordloading(false);
        if (!res.success) {
            setErrors((prev) => ({ ...prev, newPassword: res.error || 'Failed to reset password' }));
            return;
        }
        // Your logic to set the new password
        carouselApi?.scrollNext();
    }

    return (
        <>
            <section className="flex items-center justify-center min-h-screen px-4 bg-bg-2 relative">
                {/* Subtle animated background grid */}
                <motion.div
                    className="absolute inset-0 bg-[linear-gradient(var(--primary)_1px,transparent_1px),linear-gradient(90deg,var(--primary)_1px,transparent_1px)] bg-[size:100px_100px] opacity-10"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 0.1 }}
                    transition={{ duration: 0.6 }}
                />
                <div className="w-full max-w-8xl flex flex-col justify-around md:flex-row gap-4 md:gap-6 p-6 md:p-14 relative z-10">
                    <div className="relative max-w-lg w-full rounded-lg p-6 bg-bg shadow-lg m-3 sm:p-8">
                        <div className="flex-center-col items-start gap-5">
                            <ArrowLeft className="z-30 size-8 text-primary cursor-pointer" onClick={() => router.back()} />
                            <div className="flex items-center justify-between flex-row">
                                <motion.div className="flex items-center gap-2">
                                    <Image
                                        className="w-12 md:w-16 h-auto"
                                        src="/assets/images/logo/new-portal-logo.png"
                                        alt="Logo"
                                        width={64}
                                        height={64}
                                        priority
                                    />
                                    <span className="text-xl md:text-2xl font-bold text-primary">
                                        SustainGRC<sup>&reg;</sup>
                                    </span>
                                </motion.div>
                            </div>
                        </div>
                        <Carousel setApi={setCarouselApi} opts={{ watchDrag: false }}  >
                            <CarouselContent className="p-6 gap-10">
                                <CarouselItem className="max-h-[30rem] ">
                                    <div className="flex flex-col gap-4 z-20">

                                        <h2 className="text-2xl font-semibold mb-6 flex flex-row place-items-baseline justify-center gap-3">
                                            <div className="w-8 h-8 bg-bg-glass flex justify-center items-center rounded-full mt-4">
                                                <LockIcon className="size-4 text-primary" />
                                            </div>
                                            Forgot Password
                                        </h2>
                                        {/* Error Messages */}
                                        {errors.verifyEmail && (
                                            <div className="p-3 bg-red-100 text-red-700 border border-red-300 rounded-md">
                                                {errors.verifyEmail}
                                            </div>
                                        )}
                                        <div className="space-y-4 p-3">
                                            <div>
                                                <label htmlFor="email" className="block text-sm font-medium mb-1">
                                                    Email Address
                                                </label>
                                                <Input
                                                    type="email"
                                                    id="email"
                                                    className="w-full px-3 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                                                    placeholder="Enter your email address"
                                                    onChange={(e) => setEmail(e.target.value)}
                                                />
                                            </div>
                                            <Button
                                                variant="default"
                                                disabled={!email || emailLoading}
                                                onClick={() => VerifyEmail()}
                                                className="w-full mt-4"
                                            >
                                                {emailLoading ? <LoadingSpinner /> : 'Send Reset Link'}
                                            </Button>
                                        </div>
                                    </div>
                                </CarouselItem>
                                <CarouselItem className="max-h-[30rem] ">
                                    <div className="flex flex-col gap-4">

                                        <div className="flex-center-col">
                                            <h2 className="text-2xl font-semibold mb-6 flex flex-row place-items-baseline justify-center gap-3">
                                                <div className="w-8 h-8 bg-bg-glass flex justify-center items-center rounded-full mt-4">
                                                    <HiOutlineEnvelope className="size-4 text-primary" />
                                                </div>
                                                OTP Verification
                                            </h2>
                                            <h4 className="text-[0.75em] text-gray-500">
                                                Check your email to see the verification code
                                            </h4>
                                        </div>
                                        {/* Error Messages */}
                                        {errors.otp && (
                                            <div className="p-3 bg-red-100 text-red-700 border border-red-300 rounded-md">
                                                {errors.otp}
                                            </div>
                                        )}
                                        <div className="space-y-4">
                                            <div className="flex-center-col">
                                                <Form {...form}>
                                                    <form onSubmit={form.handleSubmit(onSubmit)} className="w-full space-y-12">
                                                        <FormField
                                                            control={form.control}
                                                            name="pin"
                                                            render={({ field }) => (
                                                                <FormItem >
                                                                    <FormControl>
                                                                        <div className="flex-center-row">
                                                                            <InputOTP maxLength={6} {...field}>
                                                                                <InputOTPGroup>
                                                                                    <InputOTPSlot index={0} />
                                                                                    <InputOTPSlot index={1} />
                                                                                    <InputOTPSlot index={2} />
                                                                                    <InputOTPSlot index={3} />
                                                                                    <InputOTPSlot index={4} />
                                                                                    <InputOTPSlot index={5} />
                                                                                </InputOTPGroup>
                                                                            </InputOTP>
                                                                        </div>
                                                                    </FormControl>
                                                                    <FormMessage />
                                                                </FormItem>
                                                            )}
                                                        />

                                                        <Button type="submit" className="w-full" disabled={otpLoading}>
                                                            {otpLoading ? <LoadingSpinner /> : 'Submit'}
                                                        </Button>
                                                    </form>
                                                </Form>
                                            </div>
                                        </div>
                                    </div>
                                </CarouselItem>
                                <CarouselItem className="max-h-[50rem] ">
                                    <div className="flex flex-col gap-4 p-4">

                                        <div className="flex-center-col">
                                            <h2 className="text-2xl font-semibold mb-6 flex flex-row place-items-baseline justify-center gap-3">
                                                <div className="w-8 h-8 bg-bg-glass flex justify-center items-center rounded-full mt-4">
                                                    <HiOutlineEnvelope className="size-4 text-primary" />
                                                </div>
                                                OTP Verification
                                            </h2>
                                            <h4 className="text-[0.75em] text-gray-500">
                                                Check your email to see the verification code
                                            </h4>
                                        </div>
                                        <form onSubmit={OnSubmitSetNewPassword} className="space-y-4">
                                            <div className="space-y-2">
                                                {/* Password Requirements Indicator */}
                                                <AnimatePresence mode="wait">
                                                    {(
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
                                                        required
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
                                                        required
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
                                                <Button type="submit" disabled={newPasswordloading} className="min-w-32">
                                                    {newPasswordloading ? (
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
                                    </div>
                                </CarouselItem>
                                <CarouselItem className="max-h-[30rem] ">
                                    <div className="flex flex-col gap-4 h-full">

                                        <div className="flex-1 flex-center-col">
                                            <div className="flex-center-col">
                                                <h2 className="text-2xl font-semibold mb-6 flex flex-row place-items-baseline justify-center gap-3">
                                                    <div className="w-20 aspect-square bg-bg-glass flex justify-center items-center rounded-full mt-4">
                                                        <AiFillCheckCircle className="size-8 text-primary" />
                                                    </div>
                                                    Your Password Successfully Changed
                                                </h2>
                                            </div>
                                            <div className="space-y-4">
                                                <div className="flex-center-col">
                                                    <Button className="w-full" onClick={() => router.replace("/login")}>Sign In</Button>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </CarouselItem>
                            </CarouselContent>
                        </Carousel>
                        {/* <button className="bg-active-overlay" onClick={() => carouselApi?.scrollPrev()}>prev</button>
                        <button className="bg-active-overlay" onClick={() => carouselApi?.scrollNext()}>next</button> */}
                    </div>

                    {/* Right: Image */}
                    <motion.div
                        className="w-full md:w-1/3 basis-full md:basis-2/5 rounded-xl flex items-center justify-center"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.35, delay: 0.1 }}
                    >
                        <Image
                            src="/assets/images/loginAIbk.png"
                            alt="AI visual"
                            width={900}
                            height={900}
                            className="w-full h-full object-contain"
                            priority
                        />
                    </motion.div>
                </div>

            </section>
        </>
    );
}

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