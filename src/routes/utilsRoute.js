import UtilsController from "#controllers/UtilsController.js"
import express from "express"

const router = express.Router()
const utilsController = new UtilsController()

router.post("/getDoc", utilsController.getDoc)

export default router
