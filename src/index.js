import http from "http"
import { Server as SocketIOServer } from "socket.io"
import app from "./app.js"
import initRootSocket from "./config/rootSocket.js"
import config from "./config/config.js"
import { connectDB } from "./config/knexClient.js"

console.log("Initiating")
const server = http.createServer(app)
const io = new SocketIOServer(server, { cors: { origin: "*" } })

global.io = io
initRootSocket(io)

connectDB()

// Start server
server.listen(config.port, () => {
    console.log("SERVER")
    console.log(`Listening to port ${config.port}`)
})
