
const cors = require('cors')
const express = require('express')

const pool = require('./database')
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')
const cookieParser = require('cookie-parser')

const app = express()
const PORT = 3000

app.use(cors({
    origin: 'http://localhost:5173',
    credentials: true
}))
app.use(express.json())
app.use(cookieParser())

app.get('/', (req, res) => {
    res.send('Backend is running!')
})

async function startServer() {
    try {
        app.listen(PORT, () => {
            console.log(`Server is running on port ${PORT}`)
        })
    } catch (error) {
        console.error('Failed to start server:', error)
        process.exit(1)
    }
}

function authenticateToken(req, res, next) {
    const token = req.cookies.token

    if (!token) {
        return res.status(401).json({
            message: 'Access denied'
        })
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET)
        req.user = decoded
    } catch (error) {
        return res.status(401).json({
            message: 'Invalid or expired token'
        })
    }

    next()
}

app.post('/signup', async (req, res) => {
    const { email, password } = req.body

    if (!email || !password) {
        return res.status(400).json({
            message: 'Email and password are required'
        })
    }

    if (typeof email !== 'string' || typeof password !== 'string') {
        return res.status(400).json({
            message: 'Invalid input'
        })
    }

    if (!email.includes('@') || email.length > 255) {
        return res.status(400).json({
            message: 'Invalid email address'
        })
    }

    if (
        password.length < 8 ||
        password.length >= 15 ||
        !/^[A-Z]/.test(password) ||
        (password.match(/[a-z]/g) || []).length < 2 ||
        !/[0-9]/.test(password) ||
        !/_/.test(password)
    ) {
        return res.status(400).json({
            message: 'Password does not meet the requirements'
        })
    }

    try {
        const hashedPassword = await bcrypt.hash(password, 12)

        await pool.query(
            'INSERT INTO users (email, password) VALUES ($1, $2)',
            [email, hashedPassword]
        )

        res.status(201).json({
            message: 'User registered successfully'
        })

    } catch (error) {
        if (error.code === '23505') {
            return res.status(409).json({
                message: 'Email already exists'
            })
        }

        console.error(error)

        res.status(500).json({
            message: 'Server error'
        })
    }
})

app.post('/login', async (req, res) => {
    const { email, password } = req.body || {}
    console.log("Login request with email: " + email)

    if (typeof email !== 'string' || typeof password !== 'string'
        || !email || !password) {
        return res.status(400).json({
            message: 'Email and password are required'
        })
    }

    try {
        const result = await pool.query(
            'SELECT * FROM users WHERE email = $1',
            [email]
        )

        if (result.rows.length === 0) {
            return res.status(401).json({
                message: 'Invalid email or password'
            })
        }

        const user = result.rows[0]

        const validPassword = await bcrypt.compare(password, user.password)

        if (!validPassword) {
            return res.status(401).json({
                message: 'Invalid email or password'
            })
        } else {
            console.log("Login password valid")
        }

        const token = jwt.sign(
            { userId: user.id },
            process.env.JWT_SECRET,
            { expiresIn: '1h' }
        )

        res.cookie('token', token, {
            httpOnly: true,
            secure: false,
            sameSite: 'lax',
            maxAge: 60 * 60 * 1000
        })

        res.json({
            message: 'Login successful'
        })

    } catch (error) {
        console.error(error)

        res.status(500).json({
            message: 'Server error'
        })
    }
})

app.get('/auth/check', authenticateToken, (req, res) => {
    res.json({
        message: 'Authenticated',
        userId: req.user.userId
    })
})

app.post('/logout', (req, res) => {
    res.clearCookie('token', {
        httpOnly: true,
        secure: false,
        sameSite: 'lax'
    })

    res.json({
        message: 'Logout successful'
    })
})

app.get('/posts', authenticateToken, async (req, res) => {
    posts = await pool.query(`SELECT * FROM posts`);
    console.log(posts)
    res.json(posts.rows);
})

app.delete('/posts', authenticateToken, async (req, res) => {
    deleted = await pool.query(`DELETE FROM posts RETURNING*`)

    res.json(deleted.rows);
})

app.get('/posts/:id', authenticateToken, async (req, res) => {
    const { id } = req.params

    try {
        const result = await pool.query(
            'SELECT * FROM posts WHERE id = $1',
            [id]
        )

        if (result.rows.length === 0) {
            return res.status(404).json({
                message: 'Post not found'
            })
        }

        res.json(result.rows[0])

    } catch (error) {
        console.error(error)

        res.status(500).json({
            message: 'Server error'
        })
    }
})

app.post('/posts', authenticateToken, async (req, res) => {
    const { body } = req.body || {}
    const date = new Date().toLocaleDateString('en-CA')

    try {
        const result = await pool.query(
            'INSERT INTO posts (author, date, text, image, likes) VALUES ($1, $2, $3, $4, $5) RETURNING *',
            ['user', date, body, null, 0]
        )

        res.status(201).json(result.rows[0])

    } catch (error) {
        console.error(error)

        res.status(500).json({
            message: 'Server error'
        })
    }
})

app.put('/posts/:id', authenticateToken, async (req, res) => {
    const { id } = req.params
    const { body } = req.body || {}

    try {
        const result = await pool.query(
            'UPDATE posts SET text = $1 WHERE id = $2 RETURNING *',
            [body, id]
        )

        if (result.rows.length === 0) {
            return res.status(404).json({
                message: 'Post not found'
            })
        }

        res.json(result.rows[0])

    } catch (error) {
        console.error(error)

        res.status(500).json({
            message: 'Server error'
        })
    }
})

app.delete('/posts/:id', authenticateToken, async (req, res) => {
    const { id } = req.params

    try {
        const result = await pool.query(
            'DELETE FROM posts WHERE id = $1 RETURNING *',
            [id]
        )

        if (result.rows.length === 0) {
            return res.status(404).json({
                message: 'Post not found'
            })
        }

        res.json(result.rows[0])

    } catch (error) {
        console.error(error)

        res.status(500).json({
            message: 'Server error'
        })
    }
})

startServer()
