import express from "express"
import cors from "cors"
import passport from "passport"
import httpStatus from "http-status"
import routes from "./routes/index.js"
import { jwtStrategy } from "./config/passport.js"
import { errorConverter, errorHandler } from "./middlewares/error.js"
import redisClient from "./config/redisClient.js"
import ApiError from "./helpers/ApiError.js"
// import db from "./models/index.js"

process.env.PWD = process.cwd()

const app = express()

// enable cors
app.use(cors())
app.options("*", cors())

app.use(express.static(`${process.env.PWD}/public`))

app.use(express.urlencoded({ extended: true }))
app.use(express.json())

// jwt authentication
app.use(passport.initialize())
passport.use("jwt", jwtStrategy)

// root route
app.get("/", async (req, res) => {
    res.status(200).send("Server is running...")
})

// api routes
app.use("/v1/api", routes)

// check health
app.get("/health", async (req, res) => {
    try {
        const pong = await redisClient.ping()
        res.json({ redis: pong === "PONG" ? "ok" : "error" })
    } catch (err) {
        res.status(500).json({ redis: "error", message: err.message })
    }
})

// send back a 404 error for any unknown api request
app.use((req, res, next) => {
    next(new ApiError(httpStatus.NOT_FOUND, "Not found"))
})

// convert error to ApiError, if needed
app.use(errorConverter)

// handle error
app.use(errorHandler)

// Optional: sync db
// await db.sequelize.sync();

export default app
