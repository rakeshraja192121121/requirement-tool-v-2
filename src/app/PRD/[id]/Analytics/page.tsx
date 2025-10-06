'use client';

import React from 'react';

export default function Analytics() {
  return (
    <div className='w-full p-4 font-display bg-background-light dark:bg-background-dark text-gray-800 dark:text-gray-200 min-h-screen'>
      <header className='mb-8'>
        <h1 className='text-3xl font-bold text-gray-900 dark:text-white'>
          Analytics <span className='text-gray-500 cursor-pointer hover:text-gray-700' onClick={() => window.location.href = 'http://localhost:3000/PRD'}>/PRD</span>
        </h1>
      </header>

      <div className='bg-white dark:bg-gray-900 rounded-lg shadow-md p-6'>
        <p className='text-gray-600 dark:text-gray-400'>
          Analytics content will be displayed here.
        </p>
      </div>
    </div>
  );
}