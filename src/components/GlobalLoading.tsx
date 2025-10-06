'use client';

import { useLoading } from '@/contexts/LoadingContext';
import Loading from '@/components/ui/Loading';

const GlobalLoading = () => {
  const { isLoading, message } = useLoading();
  return <Loading isVisible={isLoading} message={message} />;
};

export default GlobalLoading;