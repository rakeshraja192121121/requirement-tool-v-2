'use client';

import * as React from 'react';
import { ThemeProvider as NextThemesProvider } from 'next-themes';
import { SnackBarWrapper, useMobileView } from 'turbify-ui-elements';
import Header from '@/components/ui/Header';
import { useMounted } from '@/hooks/useMounted';
// import ReduxProvider from '@/store/provider';
import { ApolloProvider } from '@apollo/client';
import { apolloClient } from '@/services/apollo';

import {
  Person,
  CashCoin,
  ChatDots,
  Display,
  BoxArrowRight,
} from 'react-bootstrap-icons';
const userMenuItems = [
  {
    label: 'My Profile',
    icon: <Person size={18} />,
    href: 'https://login.turbify.com/accountinfo',
    newTab: true,
  },
  {
    label: 'Billing & Information',
    icon: <CashCoin size={18} />,
    href: 'https://www.turbify.com/my-services',
    newTab: true,
  },
  {
    label: 'Help Center',
    icon: <ChatDots size={18} />,
    href: 'https://help.turbify.com/s/',
    newTab: true,
  },
  {
    label: 'System Updates',
    icon: <Display size={18} />,
    href: 'https://help.turbify.com/s/system-status',
    newTab: true,
  },
  {
    label: 'Sign Out',
    icon: <BoxArrowRight size={18} />,
    href: '/logout',
    newTab: false,
  },
];

export function ThemeProvider({
  children,
  ...props
}: React.ComponentProps<typeof NextThemesProvider>) {
  const mounted = useMounted();
  const isMobileView = useMobileView();

  const notificationNode = (
    <div className='min-w-[250px] max-w-sm p-4 bg-white rounded-md shadow-lg border border-gray-200 space-y-3'>
      <h2 className='text-lg font-semibold text-gray-800'>Notifications</h2>
      <p className='text-sm text-gray-600'>
        We can put multiple notifications here.
      </p>
      <div className='space-y-1 text-sm text-gray-700'>
        <div className='px-2 py-1 rounded hover:bg-gray-100 cursor-pointer'>
          🔔 Notification 1
        </div>
        <div className='px-2 py-1 rounded hover:bg-gray-100 cursor-pointer'>
          📦 Notification 2
        </div>
        <div className='px-2 py-1 rounded hover:bg-gray-100 cursor-pointer'>
          📢 Notification 3
        </div>
      </div>
    </div>
  );

  if (!mounted) return null;
  return (
    <NextThemesProvider {...props}>
      <SnackBarWrapper toastPosition='bottom'>
        <ApolloProvider client={apolloClient}>
          <Header
            menuItems={userMenuItems}
            initial='PP'
            alias='Pavan Padaki'
            title={isMobileView ? '' : 'UI Framework'}
            hideBell={isMobileView ? true : false}
            hideCart={isMobileView ? true : false}
            cartCount={1}
            cartLink='https://checkout.turbify.com/checkout/'
            notificationNode={notificationNode}
            notifications={1}
            logoType={isMobileView ? 'icon' : 'full'}
          />
          {children}
        </ApolloProvider>
      </SnackBarWrapper>
    </NextThemesProvider>
  );
}
