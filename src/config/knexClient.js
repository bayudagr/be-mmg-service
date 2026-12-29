// src/config/db.js
import mysql from "mysql2/promise"
import config from "./config.js"
import knex from "knex"

let pool

const connectDB = async () => {
    try {
        pool = await mysql.createPool({
            host: config.dbHost,
            user: config.dbUser,
            password: config.dbPass,
            database: config.dbName,
            waitForConnections: true,
            connectionLimit: 10,
            multipleStatements: true,
        })
        console.log("Connected to MySQL")
    } catch (err) {
        console.error("MySQL connection error:", err)
    }
}

export { connectDB, pool }

const db = knex(config.knex)

export default db
