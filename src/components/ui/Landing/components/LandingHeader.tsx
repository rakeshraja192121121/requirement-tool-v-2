'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { SidebarIcon } from 'lucide-react';
import { useTheme } from 'next-themes';
import clsx from 'clsx';
import { Each, useMobileView, ThemeSwitch, Sidebar } from 'turbify-ui-elements';
import { Logo } from '@/assets';
interface stateProps {
  isSidebarVisible: boolean;
  scrolled: boolean;
}
const initialState: stateProps = {
  isSidebarVisible: false,
  scrolled: false,
};
const Header = () => {
  const isMobileView = useMobileView();
  const { setTheme, theme } = useTheme();
  const [state, setState] = useState<stateProps>(initialState);
  const toggleSidebar = () =>
    setState((prev) => ({
      ...prev,
      isSidebarVisible: !prev?.isSidebarVisible,
    }));
  const closeSidebar = () =>
    setState((prev) => ({
      ...prev,
      isSidebarVisible: false,
    }));

  const menuOptions = [
    { name: 'Home', href: '/' },
    { name: 'Components', href: '/components-library' },
    {
      name: 'Documentations',
      href: 'https://git.corp.luminate.com/platform/njs-boiler/-/blob/main/README.md?ref_type=heads',
    },
    // {
    //   name: 'Services Demo Page',
    //   href: '/services',
    // },
  ];

  const handleThemeChange = () => {
    setTheme((prevTheme) => (prevTheme === 'light' ? 'dark' : 'light'));
  };

  useEffect(() => {
    const handleScroll = () => {
      setState((prev) => ({
        ...prev,
        scrolled: window.screenY > 0,
      }));
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [state?.scrolled]);

  return (
    <React.Fragment>
      <header
        className={clsx(
          'sticky top-0 left-0 right-0 z-50 h-18 p-4 flex items-center justify-between transition-all duration-300',
          state?.scrolled
            ? 'bg-white/70 dark:bg-gray-900/70 backdrop-blur supports-[backdrop-filter]:bg-background/60 shadow-xs'
            : 'bg-transparent'
        )}
      >
        {isMobileView && (
          <button
            aria-label='Toggle sidebar'
            onClick={toggleSidebar}
            className='focus:outline-none focus:ring-2 focus:ring-rose-500 rounded'
            type='button'
          >
            <SidebarIcon className='h-6 w-6 text-gray-700 dark:text-white' />
          </button>
        )}

        <div className='flex items-center'>
          {!isMobileView && (
            <Link
              href='/'
              className='items-center gap-2.5 h-25 w-25  md:flex'
              aria-label='Turbify Logo'
            >
              <img
                src={Logo.src}
                alt='Turbify Logo'
                className='h-auto w-auto'
              />
            </Link>
          )}
        </div>

        <div className='flex-1 flex items-center justify-center space-x-6'>
          {!isMobileView && (
            <Each
              of={menuOptions}
              render={(item, index) => {
                return (
                  <Link
                    href={item?.href}
                    className='text-black dark:text-white font-medium transition hover:text-rose-500 w-auto relative group'
                    key={index}
                  >
                    {item?.name}
                    <span className='absolute left-0 bottom-0 w-0 h-0.5 bg-blue-800 transition-all group-hover:w-full'></span>
                  </Link>
                );
              }}
            />
          )}
        </div>

        <div className='flex items-center justify-between space-x-4'>
          <ThemeSwitch theme={theme} handleThemeChange={handleThemeChange} />
        </div>
      </header>
      {state?.isSidebarVisible && (
        <Sidebar
          isVisible={state?.isSidebarVisible}
          onClose={closeSidebar}
          position='left'
          logo={Logo.src}
        >
          <div className='flex flex-col items-start justify-start h-full'>
            <Each
              of={menuOptions}
              render={(item, index) => {
                return (
                  <Link
                    key={index}
                    href={item.href}
                    className='text-gray-700 text-lg text-medium dark:hover:text-white transition-colors duration-200 mb-2'
                    onClick={closeSidebar}
                  >
                    {item?.name}
                  </Link>
                );
              }}
            />
          </div>
        </Sidebar>
      )}
    </React.Fragment>
  );
};

export default Header;
