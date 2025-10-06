'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const router = useRouter();

  // ✅ Hardcoded credentials
  const VALID_USERNAME = 'admin';
  const VALID_EMAIL = 'admin@example.com';
  const VALID_PASSWORD = 'password123';

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    if (
      username === VALID_USERNAME &&
      email === VALID_EMAIL &&
      password === VALID_PASSWORD
    ) {
      localStorage.setItem('loggedInUser', username);
      alert(`✅ Welcome ${username}!`);
      router.push('/PRD'); // Redirect after login
    } else {
      setError('❌ Invalid username, email, or password');
    }
  }

  return (
    <div className='bg-gray-100 dark:bg-gray-900 text-gray-800 dark:text-gray-200 min-h-screen flex flex-col items-center justify-center px-4'>
      <div className='w-full max-w-md'>
        {/* Logo + Title */}
        <div className='flex justify-center items-center mb-8'>
          <img
            src='https://sep.turbifycdn.com/nrp/image/turbify/newturbifylogo.png'
            alt='Turbify'
            width={120}
            height={48}
            className='h-12 w-auto object-contain'
          />
        </div>

        {/* Login Card */}
        <div className='bg-white dark:bg-gray-800/50 p-8 rounded-xl shadow-lg'>
          <h2 className='text-2xl font-bold text-center text-gray-900 dark:text-white mb-6'>
            Log in to your account
          </h2>

          <form onSubmit={handleSubmit} className='space-y-6'>
            {/* Username */}
            <div>
              <label
                htmlFor='username'
                className='block text-sm font-medium text-gray-700 dark:text-gray-300'
              >
                Username
              </label>
              <div className='mt-1'>
                <input
                  id='username'
                  type='text'
                  required
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className='block w-full rounded-lg border border-gray-300 dark:border-gray-600 px-3 py-2 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm bg-gray-50 dark:bg-gray-700/50 text-gray-900 dark:text-white'
                  placeholder='Enter your username'
                />
              </div>
            </div>

            {/* Email */}
            <div>
              <label
                htmlFor='email'
                className='block text-sm font-medium text-gray-700 dark:text-gray-300'
              >
                Email
              </label>
              <div className='mt-1'>
                <input
                  id='email'
                  type='email'
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className='block w-full rounded-lg border border-gray-300 dark:border-gray-600 px-3 py-2 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm bg-gray-50 dark:bg-gray-700/50 text-gray-900 dark:text-white'
                  placeholder='Enter your email'
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label
                htmlFor='password'
                className='block text-sm font-medium text-gray-700 dark:text-gray-300'
              >
                Password
              </label>
              <div className='mt-1'>
                <input
                  id='password'
                  type='password'
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className='block w-full rounded-lg border border-gray-300 dark:border-gray-600 px-3 py-2 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm bg-gray-50 dark:bg-gray-700/50 text-gray-900 dark:text-white'
                  placeholder='Enter your password'
                />
              </div>
            </div>

            {/* Remember me + forgot password */}
            <div className='flex items-center justify-between'>
              <div className='flex items-center'>
                <input
                  id='remember-me'
                  type='checkbox'
                  className='h-4 w-4 rounded border-gray-300 dark:border-gray-600 text-blue-600 focus:ring-blue-500 bg-gray-50 dark:bg-gray-700/50'
                />
                <label
                  htmlFor='remember-me'
                  className='ml-2 block text-sm text-gray-900 dark:text-gray-300'
                >
                  Remember me
                </label>
              </div>
              <div className='text-sm'>
                <a
                  href='#'
                  className='font-medium text-blue-600 hover:text-blue-700'
                >
                  Forgot password?
                </a>
              </div>
            </div>

            {/* Error Message */}
            {error && (
              <p className='text-red-500 text-sm font-medium'>{error}</p>
            )}

            {/* Submit button */}
            <div>
              <button
                type='submit'
                className='w-full bg-blue-500 text-white py-2 px-4 rounded hover:bg-blue-600'
              >
                Login
              </button>
            </div>
          </form>

          {/* Test Credentials */}
          <div className='mt-6 p-3 bg-gray-100 dark:bg-gray-700/30 border border-gray-200 dark:border-gray-600 rounded-lg text-sm'>
            <p className='font-medium text-gray-700 dark:text-gray-300 mb-2'>
              Test Credentials:
            </p>
            <p className='text-gray-600 dark:text-gray-400'>Username: admin</p>
            <p className='text-gray-600 dark:text-gray-400'>
              Email: admin@example.com
            </p>
            <p className='text-gray-600 dark:text-gray-400'>
              Password: password123
            </p>
          </div>
        </div>

        {/* Sign up link */}
        <p className='mt-6 text-center text-sm text-gray-500 dark:text-gray-400'>
          Don&apos;t have an account?
          <a
            href='/signup'
            className='ml-1 font-medium text-blue-600 hover:text-blue-700'
          >
            Sign up
          </a>
        </p>
      </div>
    </div>
  );
}
