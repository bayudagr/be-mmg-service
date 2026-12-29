import Redis from "redis"
import config from "./config.js"
import logger from "./logger.js"

const { redis } = config

const url = `redis://${redis.host}:${redis.port}`
const client = Redis.createClient({ url })
if (redis.usePassword.toUpperCase() === "YES") {
    client.auth(redis.password)
}

try {
    await client.connect()
    console.log("Redis Client loaded!!!")
} catch (err) {
    logger.error(err)
    console.log("Failed to load Redis Client")
}
export default client
