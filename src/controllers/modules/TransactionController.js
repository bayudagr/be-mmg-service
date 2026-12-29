import httpStatus from "http-status"
import logger from "../../config/logger.js"
import TransactionService from "../../services/modules/TransactionService.js"
import responseHandler from "../../helpers/responseHandler.js"
import { defaultSuccessResponse } from "../../config/constant.js"
import { generateCode } from "#helpers/document.js"

export default class TransactionController {
    constructor() {
        this.transactionService = new TransactionService()
    }

    getList = async (req, res, next) => {
        try {
            const dataResponse = await this.transactionService.getList(req.body)
            res.status(httpStatus.OK).send(
                responseHandler.returnSuccess(
                    httpStatus.OK,
                    defaultSuccessResponse,
                    dataResponse,
                ).response,
            )
        } catch (err) {
            logger.error(err)
            next(responseHandler.parseError(err))
        }
    }

    add = async (req, res, next) => {
        try {
            const dataResponse = await this.transactionService.add(req.body)
            res.status(httpStatus.OK).send(
                responseHandler.returnSuccess(
                    httpStatus.OK,
                    defaultSuccessResponse,
                    dataResponse,
                ).response,
            )
        } catch (err) {
            logger.error(err)
            next(responseHandler.parseError(err))
        }
    }

    edit = async (req, res, next) => {
        try {
            const dataResponse = await this.transactionService.edit(req.body)
            res.status(httpStatus.OK).send(
                responseHandler.returnSuccess(
                    httpStatus.OK,
                    defaultSuccessResponse,
                    dataResponse,
                ).response,
            )
        } catch (err) {
            logger.error(err)
            next(responseHandler.parseError(err))
        }
    }

    test = async (req, res, next) => {
        try {
            const dataResponse = await generateCode("TRANSACT_CODE")
            res.status(httpStatus.OK).send(
                responseHandler.returnSuccess(
                    httpStatus.OK,
                    defaultSuccessResponse,
                    dataResponse,
                ).response,
            )
        } catch (err) {
            logger.error(err)
            next(responseHandler.parseError(err))
        }
    }
}
