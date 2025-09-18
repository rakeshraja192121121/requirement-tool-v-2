// lib/cors-middleware.ts
import Cors from 'cors'
import initMiddleware from './init-middleware'

const allowedOrigins = process.env.NODE_ENV === 'production'
  ? ['turbify.com']
  : ['localhost:3000']

const cors = Cors({
  origin: function (origin, callback) {
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true)
    } else {
      callback(new Error('Not allowed by CORS'))
    }
  },
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
})

export default initMiddleware(cors)
