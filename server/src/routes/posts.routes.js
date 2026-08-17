import express from 'express'
import { getAllPosts, getPostById, createPost, deletePost } from '../controllers/posts.controller.js'
import authenticateToken from '../middleware/auth.middleware.js'

const router = express.Router()

router.get('/', getAllPosts)
router.get('/:id', getPostById)
router.post('/', authenticateToken, createPost)
router.delete('/:id', authenticateToken, deletePost)

export default router