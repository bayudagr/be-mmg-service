import BudgetController from "#controllers/modules/BudgetController.js"
import express from "express"

const router = express.Router()
const budgetController = new BudgetController()

router.post("/get", budgetController.get)

export default router
