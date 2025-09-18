'use client';
import { GradientCard, GridLayout, ChoosePlan } from '@/components';
import React from 'react';
type Props = {};

const page = (props: Props) => {
  return (
    <React.Fragment>
      <GradientCard userName='Rana Vikrant Singh Rathore' />
      <GridLayout />
      <ChoosePlan />
    </React.Fragment>
  );
};

export default page;
