require('dotenv').config()

const { Pool } = require('pg')
const postsData = require('./posts.json')

const pool = new Pool({
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT),
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME
})

const startDatabase = async() => {
    execute(createUsersTableQuery).then(result => {
    if (result) {
        console.log("Table 'users' is created")
        }
    })

    await execute(createPostsTableQuery).then(result => { // wait for posts table to be created before adding posts
        if (result) {
            console.log("Table 'posts' is created")
        }
    })

    if (postsData) {
        for (const post of postsData) {
            const { id, author, date, text, image, likes } = post;
            execute(addDefaultPostsQuery, [author, date, text, image, likes])
        }
        console.log("Post data added to database")
    } else {
        console.log("No post data")
    }
}

const execute = async(query, params = []) => {
    try {
        await pool.query(query, params);
        return true;
    } catch (error) {
        console.error(error.stack);
        return false;
    }
};

const createUsersTableQuery = `
        CREATE TABLE IF NOT EXISTS users (
            id SERIAL PRIMARY KEY,
            email VARCHAR(255) UNIQUE NOT NULL,
            password VARCHAR(255) NOT NULL
        )`;

const createPostsTableQuery = `
        CREATE TABLE IF NOT EXISTS posts (
            id SERIAL PRIMARY KEY,
            author VARCHAR(50) NOT NULL,
            date VARCHAR(30) NOT NULL,
            text TEXT NOT NULL,
            image VARCHAR(50),
            likes INT NOT NULL
        )`

const addDefaultPostsQuery = `
        INSERT INTO posts (author, date, text, image, likes)
            VALUES ($1, $2, $3, $4, $5)
        `;

startDatabase()

module.exports = pool