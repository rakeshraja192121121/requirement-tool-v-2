import { config } from '@/config';

export default function NotFound() {
  return (
    <main className='flex flex-col items-center justify-center text-center min-h-screen px-4  dark:bg-gray-900 text-gray-800 dark:text-gray-200 leading-loose'>
      <span className='text-7xl font-bold dark:text-white  text-center  '>
        404{' '}
      </span>
      <h2 className='text-3xl font-bold dark:text-white text-center max-w-3xl '>
        Page Not Found
      </h2>
      <p className='mt-4 fond-medium text-black dark:text-white'>
        Please try &nbsp;
        <a
          target='_blank'
          className='text-blue-600 fond-medium'
          href={config?.HELP}
        >
          Help Central
        </a>
        &nbsp; or if you need more assistance contact &nbsp;
        <a
          target='_blank'
          className='text-blue-600 fond-medium'
          href={config?.SUPPORT}
        >
          Customer Care
        </a>
        .
      </p>
    </main>
  );
}
