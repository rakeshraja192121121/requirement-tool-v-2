import { ThemeProvider } from '@/components/providers/ThemeProvider';
import { GoogleTagManager } from '@next/third-parties/google';
import type { Metadata } from 'next';
import { Figtree } from 'next/font/google';
import './globals.css';
const figtree = Figtree({
  subsets: ['latin'],
  variable: '--font-figtree',
  display: 'swap',
});
const GA_TRACKING_ID = process.env.NEXT_PUBLIC_GA_ID || '';
process.env.NODE_ENV !== 'development' &&
  (['log', 'debug', 'warn', 'error', 'info'] as Array<keyof Console>).forEach(
    (m) => {
      (console[m] as unknown) = (() => {}) as (typeof console)[typeof m];
    }
  );
export const metadata: Metadata = {
  title: {
    default: 'Turbify boilerplate - Yahoo Small Business is now Turbify',
    template:
      '%s | "Turbify boilerplate - Yahoo Small Business is now Turbify"',
  },
  description:
    'Yahoo Small Business is now Turbify! Sign Up or Login to your Turbify account to register your domain name and manage hosting, orders, billing, account settings, and products.',
  facebook: { appId: '105570222879341' },
  openGraph: {
    title: 'Turbify boilerplate - Yahoo Small Business is now Turbify',
    locale: 'en_US',
    type: 'website',
    siteName: 'Turbify',
    images: [
      {
        url: 'https://sep.turbifycdn.com/nrp/image/turbify/newturbifylogo.png',
        width: 1200,
        height: 630,
        alt: 'Turbify',
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang='en'>
      <GoogleTagManager gtmId={GA_TRACKING_ID} />
      <head>
        <link
          rel='apple-touch-icon'
          sizes='180x180'
          href='https://sep.turbifycdn.com/yf/nrp/image/turbify/Turbify_favicon.svg'
        ></link>
        <link
          rel='icon'
          href='https://sep.turbifycdn.com/yf/nrp/image/turbify/Turbify_favicon.svg'
        ></link>
      </head>
      <body className={`${figtree?.className} antialiased overflow-x-hidden`}>
        <ThemeProvider
          attribute='class'
          defaultTheme='light'
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
