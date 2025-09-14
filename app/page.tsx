import Link from 'next/link';
import { UserDisplay } from '@/components/UserDisplay';

export default function Home() {

  return (
    <div className='bg-page flex justify-center items-center min-h-screen'>
      <UserDisplay />
      <Link className='text-link text-lg' href={"/hub"}> Go to hub</Link>
    </div>
  );
}
