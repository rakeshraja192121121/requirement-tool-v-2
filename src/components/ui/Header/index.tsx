'use client';

import { usePathname } from 'next/navigation';
import { Avatar, AvatarImage, AvatarFallback } from '../avatar';

import Tabs from '../Tabs';

export default function Header({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  // Pages where layout should be hidden
  const noLayoutRoutes = ['/login', '/Login', '/register', '/forgot-password'];
  const hideLayout = pathname
    ? noLayoutRoutes.includes(pathname) || pathname.startsWith('/PRD/')
    : false;

  return (
    <>
      {!hideLayout && (
        <div className='sticky top-0 z-50 w-full shadow-lg border-b border-gray-200 bg-white'>
          <div className='flex items-center justify-between py-3 px-6'>
            <a href='https://www.turbify.com' aria-label='Turbify'>
              <img
                src='https://sep.turbifycdn.com/nrp/image/turbify/newturbifylogo.png'
                alt='Turbify'
                width={100}
                height={40}
                className='shrink-0 h-10 w-auto object-contain m-2'
              />
            </a>

            <div className='ml-5'>
              <Tabs />
            </div>
            
            <Avatar className='size-10'>
              <AvatarImage src='https://github.com/shadcn.png' alt='User' />
              <AvatarFallback>U</AvatarFallback>
            </Avatar>
          </div>
        </div>
      )}

      <div className='mt-5'>{children}</div>
    </>
  );
}
