// middleware.ts
import { NextRequest, NextResponse } from 'next/server';

type Middleware = (req: NextRequest) => NextResponse | Promise<NextResponse>;


const turbifyLogin = 'https://login.turbify.com/login?.done=';
const turbifyServices = 'https://www.turbify.com/services' ;
const turbifyHelp = 'https://help.turbify.com';

// --- Auth middleware
// const withAuth: Middleware = (req) => {
//   const auth = req.cookies.get('authToken')?.value;

//   if (!auth) {
//     return NextResponse.redirect(turbifyLogin);
//   }

//   return NextResponse.next();
// };

// --- Embargo middleware
const withEmbargo: Middleware = async (req) => {

  const embargoCheckAPI = process.env.EMBARGO_CHECK_API;
  const ip = req.headers.get('x-forwarded-for')?.split(',')[0] || req.headers.get('x-real-ip') || '';

  if (!embargoCheckAPI) {
    console.error('EMBARGO_CHECK_API environment variable is not set.');
    return NextResponse.next();
  }

  try {
    const geoRes = await fetch(embargoCheckAPI.replace('%IP%', ip));
    const geoData = await geoRes.json();
    const embargoed = geoData?.isEmbargoCountry || false;
    if (embargoed) {
      return NextResponse.redirect(new URL('/blocked', req.url));
    }
  } catch (err) {
    console.error('Geolocation error:', err)
  }

  return NextResponse.next();
};

// --- Logger middleware (example)
const withLogger: Middleware = (req) => {
  console.log(`[Middleware] Path: ${req.nextUrl.pathname}`);
  return NextResponse.next();
};

// --- Compose middlewares
export async function middleware(req: NextRequest) {
  const middlewares: Middleware[] = [withLogger, withEmbargo];

  for (const fn of middlewares) {
    const res = await fn(req);
    if (res !== NextResponse.next()) return res;
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
};