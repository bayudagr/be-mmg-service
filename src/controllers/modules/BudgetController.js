import httpStatus from "http-status"
import logger from "../../config/logger.js"
import TransactionService from "../../services/modules/TransactionService.js"
import responseHandler from "../../helpers/responseHandler.js"
import { defaultSuccessResponse } from "../../config/constant.js"
import BudgetService from "#services/modules/BudgetService.js"

export default class BudgetController {
    constructor() {
        this.budgetService = new BudgetService()
    }

    get = async (req, res, next) => {
        try {
            const dataResponse = await this.budgetService.get(req.body)
            res.status(httpStatus.OK).send(
                responseHandler.returnSuccess(
                    httpStatus.OK,
                    defaultSuccessResponse,
                    dataResponse
                ).response
            )
        } catch (err) {
            logger.error(err)
            next(responseHandler.parseError(err))
        }
    }
}
