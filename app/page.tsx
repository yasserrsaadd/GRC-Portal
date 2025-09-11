import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function Home() {

  return (
    <div className='bg-page flex justify-center items-center min-h-screen'>
      <Link className='text-link text-lg' href={"/hub"}> Go to hub</Link>
    </div>
  );
}
