'use client';
import { Button } from "@/components/ui/button";
import '@/styles/globals.css';
import { motion } from "framer-motion";
import Image from "next/image";
import { useRouter } from "next/navigation";

export default function GlobalNotFound() {
  const router = useRouter();

  return (
    <html>
      <body className="">
        <div className="flex flex-col items-center justify-center min-h-screen bg-bg-2 text-center px-6">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-lg"
          >
            {/* Organization logo */}
            <div className="mb-6">
              <Image
                src="/new-portal-logo.png"
                alt="Organization Logo"
                width={80}
                height={80}
                className="mx-auto"
              />
            </div>

            <h1 className="text-6xl font-bold text-text mb-3">404</h1>
            <h2 className="text-2xl font-semibold text-text-muted mb-2">
              Page Not Found
            </h2>
            <p className="text-text-subtle mb-8">
              The page you're looking for doesn't exist or has been moved.
              Please check the URL or go back to the homepage.
            </p>

            <div className="flex flex-col sm:flex-row justify-center gap-3">
              <Button
                onClick={() => router.push("/")}
                className="bg-primary hover:bg-primary-hover rounded-xl px-6 py-2 transition-all"
              >
                Go Home
              </Button>
              <Button
                variant="outline"
                onClick={() => router.back()}
                className="border-primary text-primary rounded-xl px-6 py-2 hover:bg-bg-4 transition-all"
              >
                Go Back
              </Button>
            </div>
          </motion.div>
        </div>
      </body>
    </html>
  );
}
