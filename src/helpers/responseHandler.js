import httpStatus from "http-status"
import ApiError from "./ApiError.js"

const logError = (err) => {
    console.error(err)
}

const logErrorMiddleware = (err, req, res, next) => {
    logError(err)
    next(err)
}

const parseError = (err) => {
    return new ApiError(
        err.statusCode || httpStatus.INTERNAL_SERVER_ERROR,
        err.message ||
            httpStatus[err.statusCode] ||
            httpStatus[httpStatus.INTERNAL_SERVER_ERROR]
    )
}

const dataFormat = (data) => {
    return {
        DATA: data,
    }
}

const returnError = (statusCode, message) => {
    return {
        statusCode,
        response: {
            status: false,
            code: statusCode,
            message,
        },
    }
}
const returnSuccess = (statusCode, message, data = {}) => {
    return {
        statusCode,
        response: {
            status: true,
            code: statusCode,
            message,
            data: dataFormat(data),
        },
    }
}

const getPaginationData = (rows, page, limit) => {
    const { count: totalItems, rows: data } = rows
    const currentPage = page ? +page : 0
    const totalPages = Math.ceil(totalItems / limit)

    return {
        totalItems,
        data,
        totalPages,
        currentPage,
    }
}

export default {
    logError,
    logErrorMiddleware,
    parseError,
    returnError,
    returnSuccess,
    getPaginationData,
}
