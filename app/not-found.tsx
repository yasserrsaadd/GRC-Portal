import '@/styles/globals.css';
import Image from 'next/image';
import Link from 'next/link';
export default async function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-[#F9FAFB] text-center px-6">
      <div className="max-w-lg">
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
        <h2 className="text-2xl font-semibold text-text-muted mb-2">Page Not Found</h2>
        <p className="text-text-subtle mb-8">
          The page you're looking for doesn't exist or has been moved. Please check the URL or go
          back to the homepage.
        </p>

        <Link
          href="/"
          className="bg-primary hover:bg-primary-hover rounded-xl px-6 py-2 transition-all text-white"
        >
          Go Home
        </Link>
      </div>
    </div>
  );
}
