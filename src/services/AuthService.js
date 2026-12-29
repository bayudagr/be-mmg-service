import bcrypt from "bcryptjs"
import httpStatus from "http-status"
import UserDao from "../dao/UserDao.js"
import TokenDao from "../dao/TokenDao.js"
import { tokenTypes } from "../config/tokens.js"
import responseHandler from "../helpers/responseHandler.js"
import logger from "../config/logger.js"
import RedisService from "./RedisService.js"

class AuthService {
    constructor() {
        this.userDao = new UserDao()
        this.tokenDao = new TokenDao()
        this.redisService = new RedisService()
    }

    /**
     * Create a user
     * @param {String} email
     * @param {String} password
     * @returns {Promise<{response: {code: *, message: *, status: boolean}, statusCode: *}>}
     */
    loginWithEmailPassword = async (email, password) => {
        try {
            let message = "Login Successful"
            let statusCode = httpStatus.OK
            let user = await this.userDao.findByEmail(email)
            if (user == null) {
                return responseHandler.returnError(
                    httpStatus.BAD_REQUEST,
                    "Invalid Email Address!"
                )
            }
            const isPasswordValid = await bcrypt.compare(
                password,
                user.password
            )
            user = user.toJSON()
            delete user.password

            if (!isPasswordValid) {
                statusCode = httpStatus.BAD_REQUEST
                message = "Wrong Password!"
                return responseHandler.returnError(statusCode, message)
            }

            return responseHandler.returnSuccess(statusCode, message, user)
        } catch (e) {
            logger.error(e)
            return responseHandler.returnError(
                httpStatus.BAD_GATEWAY,
                "Something Went Wrong!!"
            )
        }
    }

    logout = async (req, res) => {
        const refreshTokenDoc = await this.tokenDao.findOne({
            token: req.body.refresh_token,
            type: tokenTypes.REFRESH,
            blacklisted: false,
        })
        if (!refreshTokenDoc) {
            return false
        }
        await this.tokenDao.remove({
            token: req.body.refresh_token,
            type: tokenTypes.REFRESH,
            blacklisted: false,
        })
        await this.tokenDao.remove({
            token: req.body.access_token,
            type: tokenTypes.ACCESS,
            blacklisted: false,
        })
        await this.redisService.removeToken(
            req.body.access_token,
            "access_token"
        )
        await this.redisService.removeToken(
            req.body.refresh_token,
            "refresh_token"
        )
        return true
    }
}

export default AuthService
