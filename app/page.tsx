import Link from 'next/link';
import { UserDisplay } from '@/components/UserDisplay';
import { UserSelectExample } from '@/examples/UserSelectExample';

export default function Home() {

  return (
    <div className='bg-page flex flex-col justify-center items-center min-h-screen'>
      <UserDisplay />
      <Link className='text-link text-lg' href={"/hub"}> Go to hub</Link>
      <UserSelectExample />
    </div>
  );
}
