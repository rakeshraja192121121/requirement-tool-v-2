import { Globe, Message } from '@/assets';
import { SearchIcon } from 'lucide-react';
import React from 'react';
import { useMobileView } from 'turbify-ui-elements';

type CardProps = {
  bgColor: string;
  borderColor: string;
  title: string;
  description?: string;
  img?: any;
};

const IdentityCard = ({
  bgColor,
  borderColor,
  title,
  description,
  img,
}: CardProps) => {
  return (
    <div
      className={`p-6 flex items-center justify-between ${bgColor} w-full max-w-3xl mb-4`}
    >
      <div className='h-40 w-40 rounded-lg overflow-hidden flex-shrink-0'>
        <img src={img} alt='Globe' className='w-full h-full object-cover' />
      </div>
      <div className='flex flex-col gap-2 ml-6 flex-grow'>
        <h1 className='text-blue-800 font-bold text-lg sm:text-md md:text-md'>
          {title}
        </h1>
        {description && (
          <span className='text-black text-sm'>{description}</span>
        )}
        <div
          className={`flex border ${borderColor}  rounded-lg overflow-hidden`}
        >
          <input
            className='outline-none px-3 py-1 w-full'
            placeholder='Type here'
          />
          <button className='bg-blue-800 px-4 flex items-center justify-center text-white'>
            <SearchIcon className='h-4 w-4' />
          </button>
        </div>
      </div>
    </div>
  );
};

const Index = () => {
  const isMobileView = useMobileView();
  return (
    <div
      className={`flex items-center justify-center flex-${
        isMobileView ? 'col' : 'row'
      } md:items-center py-6 `}
    >
      <IdentityCard
        bgColor='bg-blue-100'
        borderColor='border-gray-300'
        title='Claim your online Identity'
        img={Globe.src}
        description='Your next big idea starts with a new domain'
      />
      <IdentityCard
        bgColor='bg-orange-100'
        borderColor='border-gray-300'
        img={Message.src}
        title='Check How Your Business Appears Online'
      />
    </div>
  );
};

export default Index;
