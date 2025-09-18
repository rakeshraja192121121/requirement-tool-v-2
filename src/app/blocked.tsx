export default function BlockedPage() {
  return (
    <main className='flex flex-col items-center justify-center text-center min-h-screen px-4  dark:bg-gray-900 text-gray-800 dark:text-gray-200 leading-loose'>
      <span className='text-7xl font-bold dark:text-white  text-center  '>
        403
      </span>
      <h2 className='text-3xl font-bold dark:text-white text-center max-w-3xl '>
        Access Denied
      </h2>
      <p className='text-lg text-gray-700 dark:text-white max-w-xl'>
        Unfortunately, our services are not available in your region due to
        legal or regulatory restrictions.
      </p>
      <p className='mt-6 text-sm text-gray-500 dark:text-white'>
        If you believe this is an error, please contact our support team.
      </p>
    </main>
  );
}
