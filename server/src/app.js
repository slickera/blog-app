import express from 'express'
import cors from 'cors'
import cookieParser from 'cookie-parser'
import authRouter from './routes/auth.routes.js'
import postsRouter from './routes/posts.routes.js'

const app = express()
app.use(cookieParser())

app.use(cors({
    origin: process.env.CLIENT_URL,
    credentials: true,
}))

app.use(express.json())

app.use('/auth', authRouter)
app.use('/posts', postsRouter)

export default app