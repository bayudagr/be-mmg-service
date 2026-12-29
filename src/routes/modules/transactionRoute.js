import express from "express"
import TransactionController from "../../controllers/modules/TransactionController.js"

const router = express.Router()
const transactionController = new TransactionController()

router.post("/getList", transactionController.getList)
router.post("/add", transactionController.add)
router.post("/edit", transactionController.edit)

router.post("/test", transactionController.test)

export default router
