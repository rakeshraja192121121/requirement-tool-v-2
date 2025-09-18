import Link from 'next/link';
import React from 'react';
import { useMobileView } from 'turbify-ui-elements';
interface gradientCardProps {
  userName?: string;
  href?: string;
}
const GradientCard: React.FC<gradientCardProps> = ({ userName, href }) => {
  const isMobileView = useMobileView();
  return (
    <section className='flex justify-between items-center p-4 bg-gradient-to-r from-white via-blue-50 to-blue-100 dark:bg-gradient-to-r dark:from-black dark:via-gray-900 dark:to-gray-700'>
      <div className='line-height-7'>
        <h1
          className={`font-semibold text-${
            isMobileView ? 'lg' : 'xl'
          } md:text-lg`}
        >
          {userName ?? 'User'}, you're all set to grow
        </h1>
        <p className='text-sm font-medium text-gray-500'>
          What would you like to work on today?
        </p>
      </div>
      {!isMobileView && (
        <div className='flex flex-col items-center justify-center text-center'>
          <h1 className='font-semibold text-xl md:text-lg'>
            Need Help Finding something ?
          </h1>
          <span className='text-sm font-medium text-gray-500'>
            We will guide you to the right place.
            <Link
              className='text-blue-600 text-md cursor-pointer font-semibold ml-2'
              href={href ?? '#'}
            >
              Contact Support
            </Link>
          </span>
        </div>
      )}
    </section>
  );
};

export default GradientCard;
