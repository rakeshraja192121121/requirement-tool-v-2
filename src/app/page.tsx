'use client';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function App() {
  const router = useRouter();

  useEffect(() => {
    const isAuthenticated = localStorage.getItem('isAuthenticated');
    if (!isAuthenticated) {
      router.push('/Login');
    } else {
      router.push('/PRD');
    }
  }, [router]);

  return <div>Redirecting...</div>;
}
