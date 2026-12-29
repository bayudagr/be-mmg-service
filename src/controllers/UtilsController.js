export default class UtilsController {
    getDoc = async (req, res, next) => {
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
}
