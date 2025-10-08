'use client';
import { motion } from "framer-motion";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button"; // optional if using shadcn/ui

export default function GlobalNotFound() {
  const router = useRouter();

  return (
    <html>
      <body className="w-screen h-screen flex justify-center items-center flex-col gap-6 relative">
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 text-center px-6">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-lg"
      >
        {/* Organization logo */}
        <div className="mb-6">
          <Image
            src="/new-portal-logo.png" // place your logo in /public/logo.svg
            alt="Organization Logo"
            width={80}
            height={80}
            className="mx-auto"
          />
        </div>

        <h1 className="text-6xl font-bold text-gray-800 mb-3">404</h1>
        <h2 className="text-2xl font-semibold text-gray-700 mb-2">
          Page Not Found
        </h2>
        <p className="text-gray-500 mb-8">
          The page you’re looking for doesn’t exist or has been moved.
          Please check the URL or go back to the homepage.
        </p>

        <div className="flex flex-col sm:flex-row justify-center gap-3">
          <Button
            onClick={() => router.push("/")}
            className="bg-blue-600 hover:bg-blue-700 text-white rounded-xl px-6 py-2 transition-all"
          >
            Go Home
          </Button>
          <Button
            variant="outline"
            onClick={() => router.back()}
            className="border-blue-600 text-blue-600 rounded-xl px-6 py-2 hover:bg-blue-50 transition-all"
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
