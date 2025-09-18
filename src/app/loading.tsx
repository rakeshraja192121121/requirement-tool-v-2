import React from 'react';

const loading = () => {
  return (
    <main className='fixed inset-0 z-50 flex items-center justify-center animate-fadeIn'>
      <div className='flex justify-center items-center z-10'>
        <div className='dot-spinner mr-2'>
          {[...Array(3)].map((_, index) => (
            <div key={index} className='dot-blue' />
          ))}
        </div>
        <p className='font-semibold text-lg'>Loading...</p>
      </div>
    </main>
  );
};

export default loading;
