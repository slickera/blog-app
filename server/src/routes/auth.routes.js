import express from 'express'
import { login, logout, register, getMe } from '../controllers/auth.controller.js'
import authenticateToken from '../middleware/auth.middleware.js'

const router = express.Router()

router.post('/register', register)
router.post('/login', login)
router.post('/logout', logout)

router.get('/me', authenticateToken, getMe)

export default router