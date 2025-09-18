'use client';
import { Footer } from '@/components';
import React from 'react';
interface Props {
  children: React.ReactNode;
}
const layout: React.FC<Props> = ({ children }: Props) => {
  return (
    <React.Fragment>
      {children}
      <Footer />
    </React.Fragment>
  );
};

export default layout;
