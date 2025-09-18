import Cors from 'cors'
import initMiddleware from '../../lib/init-middleware'

const cors = initMiddleware(
  Cors({
    origin: '*.turbify.com',
    credentials: true,
    methods: ['GET', 'POST'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  })
)

export default async function handler(req:any, res:any) {
  await cors(req, res)
  res.status(200).json({ message: 'CORS allowed for turbify.com' })
}