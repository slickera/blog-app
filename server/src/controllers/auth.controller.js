import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'
import prisma from '../db/index.js'

const SALT_ROUNDS = 10

export async function register(req, res) {
    const { username, password } = req.body

    if (!username || !password) {
        return res.status(400).json({ message: 'Username and password are required' })
    }

    const passwordHash = await bcrypt.hash(password, SALT_ROUNDS)

    await prisma.user.create({ data: { username, passwordHash } })

    res.status(201).json({ message: 'User registered successfully' })

}

export async function login(req, res) {
    const { username, password } = req.body

    if (!username || !password) {
        return res.status(400).json({ message: 'Username and password are required' })
    }

    const user = await prisma.user.findUnique({ where: { username } })

    if (!user) {
        return res.status(404).json({ message: 'User not found' })
    }

    const isValid = await bcrypt.compare(password, user.passwordHash)

    if (!isValid) {
        return res.status(401).json({ message: 'Invalid username or password' })
    }

    const token = jwt.sign({ userId: user.id, username: user.username }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN })
    res.cookie('token', token, { httpOnly: true })
    res.json({ message: 'Login successful', userId: user.id, username: user.username })
}

export async function logout(req, res) {
    res.clearCookie('token')
    res.json({ message: 'Logout successful' })
}

export async function getMe(req, res) {
    res.json(req.user)
}