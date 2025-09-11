import '@/styles/globals.css';
import Link from 'next/link';

export default function GlobalNotFound() {
  return (
    <html>
      <body className="w-screen h-screen flex justify-center items-center flex-col gap-6 relative">
        <h1 className="text-6xl font-bold">😁 0- Faisal says hello -0 😁</h1>
        <Link
          href="/"
          className="text-3xl font-semibold hover:text-gray-600 text-red-600 hover:underline transition-all"
        >
          This page does not exist. go back 👈🏼
        </Link>
        <div className="from-green-600 to-blue-600 bg-gradient-to-b absolute top-0 left-0 h-full w-full -z-1 animate-pulse duration-1000"></div>
      </body>
    </html>
  );
}
