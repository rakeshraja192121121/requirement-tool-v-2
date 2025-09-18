import { Home, ShoppingBagIcon, User } from 'lucide-react';
import React from 'react';
import { BottomTabs, useMobileView } from 'turbify-ui-elements';
const Link = ({
  href,
  children,
  className,
}: {
  href: string;
  className?: string;
  children: React.ReactNode;
}) => (
  <a href={href} className={className}>
    {children}
  </a>
);
const Footer = () => {
  const isMobileView = useMobileView();
  const isAuthenticated = true;
  const navItems = [
    {
      href: '/cart',
      label: 'Cart',
      icon: ShoppingBagIcon,
    },
    { href: '/', label: 'Home', icon: Home },
    { href: '/user', label: 'Account', icon: User },
  ];
  return (
    <React.Fragment>
      {isAuthenticated && isMobileView ? (
        <BottomTabs
          itemCount={1}
          navItems={navItems}
          currentPath='/profile'
          isAuthenticated={isAuthenticated}
          accountPath='/account'
          loginPath='/login'
          LinkComponent={Link}
        />
      ) : (
        <footer className='bg-orange-200 flex justify-center items-center text-black w-full p-2'>
          <span
            className={`${
              isMobileView ? 'text-xs font-medium' : 'text-md font-medium'
            }`}
          >
            ©2025 Turbify <a href='#'>Privacy Policy</a> |{' '}
            <a href='#'>Terms of Service</a> | <a href='#'>Manage Cookies</a>
          </span>
        </footer>
      )}
    </React.Fragment>
  );
};

export default Footer;
