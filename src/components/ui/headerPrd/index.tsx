'use client';

import { usePathname } from 'next/navigation';
import { Avatar, AvatarImage, AvatarFallback } from '../avatar';
import ProjectNav from '../ProjectNav';
import PreviewModal from '../PreviewModal';
import SaveButton from '../SaveButton';
import React, { useState } from 'react';

export default function Header({ children }: { children?: React.ReactNode }) {
  const pathname = usePathname();
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);

  // Pages where layout should be hidden
  const noLayoutRoutes = ['/login', '/Login', '/register', '/forgot-password'];
  const hideLayout = pathname ? noLayoutRoutes.includes(pathname) : false;
  
  // Check if we're on a PRD page to show preview button
  const isPRDPage = pathname?.includes('/PRD/');
  
  console.log('Header render - pathname:', pathname);
  console.log('Header render - isPRDPage:', isPRDPage);
  console.log('Header render - isPreviewOpen:', isPreviewOpen);

  return (
    <>
      {!hideLayout && (
        <>
          {/* ✅ Fixed header */}
          <div className='w-full fixed top-0 left-0 shadow-lg border-b border-gray-200 bg-white z-50'>
            <div className='flex items-center justify-between py-3 px-6'>
              <a href='https://www.turbify.com' aria-label='Turbify'>
                <img
                  src='https://sep.turbifycdn.com/nrp/image/turbify/newturbifylogo.png'
                  alt='Turbify'
                  width={90}
                  height={40}
                  className='shrink-0 h-10 w-auto object-contain m-2'
                />
              </a>

              <div className='flex-1 flex justify-start' style={{marginLeft: '5px'}}>
                <ProjectNav />
              </div>

              {isPRDPage && (
                <div className='flex items-center mr-5' style={{ gap: '5px' }}>
                  <SaveButton />
                  <button
                    onClick={() => {
                      console.log('Preview button clicked!');
                      setIsPreviewOpen(true);
                    }}
                    className='p-2 bg-white rounded-full shadow-lg hover:shadow-xl transition-shadow'
                    title='Preview Document'
                  >
                    <img
                      src='https://img.icons8.com/?size=100&id=snoOY8TdJ2J1&format=png&color=2563eb'
                      alt='Preview'
                      className='w-6 h-6'
                    />
                  </button>
                </div>
              )}

              <Avatar className='size-10'>
                <AvatarImage src='https://github.com/shadcn.png' alt='User' />
                <AvatarFallback>U</AvatarFallback>
              </Avatar>
            </div>
          </div>

          {/* ✅ Push page content down (avoid overlap with fixed header) */}
          <div className='pt-16'>{children}</div>
          
          {/* Preview Modal */}
          <PreviewModal 
            isOpen={isPreviewOpen} 
            onClose={() => setIsPreviewOpen(false)} 
          />
        </>
      )}
    </>
  );
}
