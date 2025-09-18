'use client';
import { GradientCard, GridLayout, ChoosePlan } from '@/components';
import { config } from '@/config';
import React from 'react';

const ServicesPage = () => {
  const arrayOfPlans = [
    {
      id: 0,
      title: 'Website Design',
      plan: 'Standard',
      description: 'A starter website design package for small businesses.',
      data: [
        '5-page custom website',
        'Responsive design',
        'Basic SEO setup',
        '1 design revision',
        'Email/contact form integration',
      ],
      isRecomended: false,
      image: 'https://picsum.photos/200',
    },
    {
      id: 1,
      title: 'Website Design',
      plan: 'Professional',
      description: 'A comprehensive package for growing businesses.',
      data: [
        '10-page custom website',
        'Responsive & mobile-first design',
        'Advanced SEO',
        '3 design revisions',
        'CMS integration (WordPress)',
      ],
      isRecomended: true,
      image: 'https://picsum.photos/200',
    },
    {
      id: 2,
      title: 'Website Design',
      plan: 'Enterprise',
      description: 'A robust solution for enterprises with complex needs.',
      data: [
        'Unlimited pages',
        'Custom UI/UX design',
        'Full SEO strategy',
        'Unlimited revisions',
        'Headless CMS or custom CMS',
      ],
      isRecomended: false,
      image: 'https://picsum.photos/200',
    },
    {
      id: 3,
      title: 'Website Design',
      plan: 'Enterprise',
      description: 'A robust solution for enterprises with complex needs.',
      data: [
        'Unlimited pages',
        'Custom UI/UX design',
        'Full SEO strategy',
        'Unlimited revisions',
        'Headless CMS or custom CMS',
      ],
      isRecomended: false,
      image: 'https://picsum.photos/200',
    },
    {
      id: 4,
      title: 'Website Design',
      plan: 'Enterprise',
      description: 'A robust solution for enterprises with complex needs.',
      data: [
        'Unlimited pages',
        'Custom UI/UX design',
        'Full SEO strategy',
        'Unlimited revisions',
        'Headless CMS or custom CMS',
      ],
      isRecomended: false,
      image: 'https://picsum.photos/200',
    },
  ];
  return (
    <React.Fragment>
      <GradientCard
        userName='Rana Vikrant Singh Rathore'
        href={config?.SUPPORT}
      />
      <GridLayout />
      <ChoosePlan arrayOfPlans={arrayOfPlans} />
    </React.Fragment>
  );
};
export default ServicesPage;
