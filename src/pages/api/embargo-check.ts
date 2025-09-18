// pages/api/embargo-check.ts
import type { NextApiRequest, NextApiResponse } from 'next';
export default async function embargoHandler(req: NextApiRequest, res: NextApiResponse) {
  const embargoCheckAPI = process.env.EMBARGO_CHECK_API || "";
  const ip = (req.headers['x-forwarded-for'] as string)?.split(',')[0] || req.socket.remoteAddress || '';

  try {
    const geoRes = await fetch(embargoCheckAPI);
    const geoData = await geoRes.json();
    return res.status(200).json(geoData) ;
    
  } catch (error) {
    console.error('Geo check failed:', error)
    return res.status(500).json({ error: 'Failed to determine location' })
  }
}
