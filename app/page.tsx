import { Button } from '@/components/ui/button';

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-80px)]">
      <h1 className="text-4xl font-bold mb-4">Welcome to My Next.js App!</h1>
      <p className="text-lg text-gray-600 mb-8">This is a refactored project with Shadcn UI.</p>
      <Button variant="ghost" className="bg-[var(--primary)] text-[var(--primary-foreground)]">
        Get Started
      </Button>
    </div>
  );
}
