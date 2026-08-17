import prisma from '../db/index.js'


export async function getAllPosts(req, res) {
    try {
        const posts = await prisma.post.findMany({ include: { author: { select: { id: true, username: true } } } })

        res.status(200).json(posts)
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch posts' })
    }
}

export async function getPostById(req, res) {
    const { id } = req.params

    try {
        const post = await prisma.post.findUnique({ where: { id: parseInt(id) }, include: { author: { select: { id: true, username: true } } } })

        if (!post) {
            return res.status(404).json({ error: 'Post not found' })
        }

        res.status(200).json(post)
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch post' })
    }
}

export async function createPost(req, res) {
    const { title, body } = req.body

    if (!title || !body) {
        return res.status(400).json({ error: 'Title and body are required' })
    }

    try {
        const newPost = await prisma.post.create({
            data: {
                title,
                body,
                authorId: req.user.userId
            }
        })

        res.status(201).json(newPost)
    } catch (error) {
        res.status(500).json({ error: 'Failed to create post' })
    }
}

export async function deletePost(req, res) {
    const postId = req.params.id

    try {
        const post = await prisma.post.findUnique({ where: { id: parseInt(postId) } })

        if (!post) {
            return res.status(404).json({ error: 'Post not found' })
        }

        if (post.authorId !== req.user.userId) {
            return res.status(403).json({ error: 'You are not authorized to delete this post' })
        }

        await prisma.post.delete({ where: { id: parseInt(postId) } })
        res.status(200).json({ message: 'Post deleted successfully' })
    } catch (error) {
        res.status(500).json({ error: 'Failed to delete post' })
    }
}