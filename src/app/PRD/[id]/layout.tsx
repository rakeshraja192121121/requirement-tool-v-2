'use client';

import React, { useState } from 'react';
import HeaderPrd from '@/components/ui/headerPrd';
import SaveButton from '@/components/ui/SaveButton';
import ReduxProvider from '@/store/provider';

export default function ProjectLayout({
  children,
}: {
  children: React.ReactNode;
}): React.JSX.Element {
  return (
    <ReduxProvider>
      <div className='min-h-screen bg-gray-50'>
        <HeaderPrd />
        <main className='pt-5'>{children}</main>
      </div>
    </ReduxProvider>
  );
}
