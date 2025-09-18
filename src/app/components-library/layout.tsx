'use client';
import React from 'react';
import { Header, useMobileView } from 'turbify-ui-elements';

interface Props {
  children: React.ReactNode;
}

const layout: React.FC<Props> = ({ children }: Props) => {
  const isMobileView = useMobileView();
  return (
    <React.Fragment>
      
      {children}
    </React.Fragment>
  );
};

export default layout;
