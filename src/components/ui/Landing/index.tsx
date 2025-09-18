'use client';
import React from 'react';
import Link from 'next/link';
import LandingHeader from './components/LandingHeader';
import { useMobileView } from 'turbify-ui-elements';
import { ArrowRight } from 'lucide-react';
const Landing = () => {
  const isMobileView = useMobileView();
  return (
    <React.Fragment>
      {/* <LandingHeader /> */}
      <main className='min-h-screen p-4 space-y-6 text-white flex flex-col items-center justify-center relative'>
        <div className='absolute top-0 left-0 w-full h-full bg-gradient-to-t from-blue-900 via-blue-800 to-blue-500 to-transparent dark:bg-gradient-to-t dark:from-gray-900 dark:via-gray-800 dark:to-transparent dark:opacity-80' />
        <div className='relative z-10 flex flex-col items-center justify-center text-center space-y-2'>
          <p className='text-3xl sm:text-4xl md:text-5xl font-extrabold leading-tight'>
            Welcome to Turbify Boilerplate
          </p>

          <p className='text-md sm:text-base md:text-lg max-w-xl mx-auto mb-3'>
            A powerful, customizable, and easy-to-use framework for building web
            apps. Built using Tailwind CSS, Next.js, and TypeScript.
          </p>
          <div
            className={`flex flex-${
              isMobileView ? 'col' : 'row'
            } sm:space-x-6 space-y-4 sm:space-y-0`}
          >
            <Link
              href= 'https://git.corp.luminate.com/platform/njs-boiler/-/blob/main/README.md?ref_type=heads'
              className='flex items-center bg-black dark:bg-blue-800 text-white font-semibold px-4 py-2 rounded-full transition-all  duration-500 hover:scale-105 '
            >
              Documentation
            </Link>
            <Link               href='/components-library'
>
              <div className='group relative inline-flex items-center overflow-hidden rounded-full bg-black dark:bg-green-500 px-4 py-2 text-white transition-all duration-500 hover:scale-105'>
                <span className='font-semibold transition-all group-hover:mr-7'>
              Components Library
                </span>
                <div className='absolute -end-full transition-all group-hover:end-1 bg-black  p-1 rounded-full flex items-center justify-center transition-all duration-300 group-hover:opacity-100 opacity-0 group-hover:rotate-[-45deg]'>
                  <ArrowRight className='transition-all duration-300 group-hover:opacity-100 opacity-0 hover:animate-pulse' />
                </div>
              </div>
            </Link>
          </div>
        </div>
      </main>
    </React.Fragment>
  );
};

export default Landing;
