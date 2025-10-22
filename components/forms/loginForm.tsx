'use client';

import { useAuthStore } from '@/lib/stores/authStore';
import { AnimatePresence, motion, type Variants } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import type React from 'react';
import { useEffect, useState } from 'react';
import { FaRegEye, FaRegEyeSlash } from 'react-icons/fa';
import { Button } from '../ui/button';

export default function LoginForm() {
    const router = useRouter();
    const { login, isAuthenticated, isLoading, error, clearError } = useAuthStore();

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [rememberMe, setRememberMe] = useState(false);
    const [showPassword, setShowPassword] = useState(false);

    // Redirect when already authenticated
    useEffect(() => {
        if (isAuthenticated) {
            // Check if there's a redirect URL saved
            const redirectUrl = localStorage.getItem('redirectAfterLogin');
            if (redirectUrl) {
                localStorage.removeItem('redirectAfterLogin');
                router.replace(redirectUrl);
            } else {
                router.replace('/');
            }
        }
    }, [isAuthenticated, router]);

    // Enter key to submit (when focus is not inside form)
    useEffect(() => {
        const onKeyPress = (e: KeyboardEvent) => {
            if (e.key === 'Enter' && !isLoading) {
                document.getElementById('login-submit-btn')?.dispatchEvent(
                    new MouseEvent('click', { bubbles: true })
                );
            }
        };
        window.addEventListener('keypress', onKeyPress);
        return () => window.removeEventListener('keypress', onKeyPress);
    }, [isLoading]);

    const onSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        clearError();
        await login(email, password, rememberMe);
    };

    // Animations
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

    const fieldVariants: Variants = {
        hidden: { opacity: 0, x: -15 },
        visible: {
            opacity: 1,
            x: 0,
            transition: {
                duration: 0.25
            }
        },
    };

    const errorVariants: Variants = {
        hidden: {
            opacity: 0,
            y: -8,
            height: 0
        },
        visible: {
            opacity: 1,
            y: 0,
            height: 'auto',
            transition: {
                duration: 0.25
            }
        },
        exit: {
            opacity: 0,
            y: -8,
            height: 0,
            transition: {
                duration: 0.2
            }
        },
    };

    const buttonVariants: Variants = {
        idle: { scale: 1 },
        hover: {
            scale: 1.02,
            transition: {
                duration: 0.15
            }
        },
        tap: { scale: 0.98 },
        loading: { scale: 1 },
    };

    const spinnerVariants: Variants = {
        animate: {
            rotate: 360,
            transition: {
                duration: 1,
                repeat: Infinity,
                ease: 'linear'
            }
        },
    };

    return (
        <>
            <section className="flex items-center justify-center min-h-screen px-4 py-8 bg-bg-2 relative overflow-x-hidden overflow-y-auto">
                {/* Subtle animated background grid */}
                <motion.div
                    className="absolute inset-0 bg-[linear-gradient(var(--primary)_1px,transparent_1px),linear-gradient(90deg,var(--primary)_1px,transparent_1px)] bg-[size:100px_100px] opacity-10"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 0.1 }}
                    transition={{ duration: 0.6 }}
                />

                <div className="w-full max-w-8xl flex flex-col justify-around md:flex-row gap-4 md:gap-6 p-6 md:p-14 relative z-10 overflow-y-auto">
                    {/* Left: Form */}
                    <AnimatePresence mode="wait">
                        <motion.div
                            key="login-card"
                            variants={formVariants}
                            initial="hidden"
                            animate="visible"
                            exit="exit"
                            className="w-full md:w-1/3 basis-full md:basis-2/5 rounded-xl shadow-lg m-4 bg-bg-1 p-6 md:p-10"
                        >
                            <motion.div variants={fieldVariants} className="flex items-center gap-2">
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

                            <motion.h2
                                variants={fieldVariants}
                                className="my-4 md:my-6 pb-2 md:pb-4 text-xl md:text-2xl font-medium text-center text-text-muted"
                            >
                                Connect to Your SustainGRC<sup>&reg;</sup> <br /> Intelligent Platform
                            </motion.h2>

                            {/* Error banner */}
                            <AnimatePresence>
                                {error && (
                                    <motion.div
                                        variants={errorVariants}
                                        initial="hidden"
                                        animate="visible"
                                        exit="exit"
                                        className="bg-danger-muted/20 border border-danger text-danger rounded-md p-3 mb-4"
                                        role="alert"
                                    >
                                        <motion.div
                                            initial={{ x: 0 }}
                                            animate={{ x: [0, -6, 6, -3, 3, 0] }}
                                            transition={{ duration: 0.35 }}
                                        >
                                            {error}
                                        </motion.div>
                                    </motion.div>
                                )}
                            </AnimatePresence>

                            <form onSubmit={onSubmit} className="flex flex-col">
                                <motion.div variants={fieldVariants} className="flex flex-col mb-4">
                                    <label className="font-bold text-text" htmlFor="email">
                                        Email
                                    </label>
                                    <motion.input
                                        whileFocus={{ scale: 1.01 }}
                                        transition={{ duration: 0.12 }}
                                        className="p-3 mt-1 border rounded-md focus:border-primary outline-0"
                                        type="email"
                                        name="email"
                                        placeholder="Enter your registered email"
                                        id="email"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        required
                                    />
                                </motion.div>

                                <motion.div variants={fieldVariants} className="flex flex-col mb-4">
                                    <label className="font-bold text-text" htmlFor="password">
                                        Password
                                    </label>
                                    <div className="flex border rounded-md items-center justify-between">
                                        <motion.input
                                            whileFocus={{ scale: 1.01 }}
                                            transition={{ duration: 0.12 }}
                                            className="p-3 w-full rounded-md focus:border-primary outline-0"
                                            type={showPassword ? 'text' : 'password'}
                                            name="password"
                                            placeholder="Enter your password"
                                            id="password"
                                            value={password}
                                            onChange={(e) => setPassword(e.target.value)}
                                            required
                                        />
                                        <button
                                            type="button"
                                            className="flex mr-4 cursor-pointer"
                                            onClick={() => setShowPassword((s) => !s)}
                                            aria-label={showPassword ? 'Hide password' : 'Show password'}
                                        >
                                            {showPassword ? (
                                                <FaRegEye className="w-5 h-5 md:w-6 md:h-6 text-primary" />
                                            ) : (
                                                <FaRegEyeSlash className="w-5 h-5 md:w-6 md:h-6 text-text-muted" />
                                            )}
                                        </button>
                                    </div>
                                </motion.div>

                                <motion.div variants={fieldVariants} className="flex items-center justify-between text-base text-text-muted">
                                    <label className="flex items-center gap-2 cursor-pointer">
                                        <input
                                            type="checkbox"
                                            className="focus:ring-primary w-4 h-4 cursor-pointer accent-primary"
                                            checked={rememberMe}
                                            onChange={(e) => setRememberMe(e.target.checked)}
                                        />
                                        <span className="font-medium text-text-muted">Remember me</span>
                                    </label>

                                    <Link href="/forgot-password" className="underline text-text-muted hover:text-secondary">
                                        Forgot Password?
                                    </Link>
                                </motion.div>

                                <motion.div variants={fieldVariants} className="flex items-center justify-center gap-3 mt-6">
                                    <Button
                                        id="login-submit-btn"
                                        type="submit"
                                        className={`w-full text-lg border rounded-md px-5 py-3 ${isLoading ? 'cursor-not-allowed' : 'hover:bg-secondary'
                                            }`}
                                        disabled={isLoading}
                                        variant={"ghost"}
                                    >
                                        <AnimatePresence mode="wait">
                                            {isLoading ? (
                                                <motion.span
                                                    key="spinner"
                                                    className="inline-flex items-center gap-2"
                                                    initial={{ opacity: 0 }}
                                                    animate={{ opacity: 1 }}
                                                    exit={{ opacity: 0 }}
                                                >
                                                    <motion.span
                                                        className="w-5 h-5 border-2 border-white border-t-transparent rounded-full inline-block"
                                                        variants={spinnerVariants}
                                                        animate="animate"
                                                        aria-hidden
                                                    />
                                                    Signing in…
                                                </motion.span>
                                            ) : (
                                                <motion.span key="label" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                                                    Login
                                                </motion.span>
                                            )}
                                        </AnimatePresence>
                                    </Button>
                                </motion.div>
                            </form>

                            <motion.p variants={fieldVariants} className="mt-5 text-sm text-center">
                                By logging in, you agree to our
                                <a
                                    className="pl-1 font-semibold underline underline-offset-2"
                                    href="https://levelupesg.co/legal/privacy-policy"
                                    target="_blank"
                                    rel="noreferrer"
                                >
                                    Privacy Policy
                                </a>
                            </motion.p>
                        </motion.div>
                    </AnimatePresence>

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
