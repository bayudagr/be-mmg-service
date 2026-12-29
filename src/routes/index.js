import express from "express"
import authRoute from "./modules/authRoute.js"
import budgetRoute from "./modules/budgetRoute.js"
import transactionRoute from "./modules/transactionRoute.js"

const router = express.Router()

const routes = [
    {
        path: "/auth",
        route: authRoute,
    },
    {
        path: "/budget",
        route: budgetRoute,
    },
    {
        path: "/transaction",
        route: transactionRoute,
    },
]

routes.forEach((route) => {
    router.use(route.path, route.route)
})

export default router
