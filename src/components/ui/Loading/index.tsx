import React from 'react';

interface LoadingProps {
  isVisible: boolean;
  message?: string;
}

const Loading: React.FC<LoadingProps> = ({
  isVisible,
  message = 'Loading...',
}) => {
  if (!isVisible) return null;

  return (
    <div className='fixed inset-0 z-50 flex items-center justify-center bg-black/50'>
      <div className=' dark:bg-gray-800 rounded-lg shadow-lg p-8 flex flex-col items-center'>
        <div className='flex justify-center items-center mb-4'>
          <div className='animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500'></div>
        </div>
        <p className='font-semibold text-lg text-gray-900 dark:text-white'>
          {message}
        </p>
      </div>
    </div>
  );
};

export default Loading;
