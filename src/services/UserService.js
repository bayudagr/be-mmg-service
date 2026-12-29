import httpStatus from "http-status"
import bcrypt from "bcryptjs"
import { v4 as uuidv4 } from "uuid"
import UserDao from "../dao/UserDao.js"
import db from "../config/knexClient.js"
import responseHandler from "../helpers/responseHandler.js"
import logger from "../config/logger.js"
import { userConstant } from "../config/constant.js"

class UserService {
    constructor() {
        this.userDao = new UserDao(db)
    }

    /**
     * Create a user
     * @param {Object} param
     * @returns {Object}
     */
    createUser = async (param) => {
        const userBody = param
        try {
            let message =
                "Successfully Registered the account! Please Verify your email."
            if (await this.userDao.isEmailExists(userBody.email)) {
                return responseHandler.returnError(
                    httpStatus.BAD_REQUEST,
                    "Email already taken"
                )
            }
            const uuid = uuidv4()
            userBody.email = userBody.email.toLowerCase()
            userBody.password = bcrypt.hashSync(userBody.password, 8)
            userBody.uuid = uuid
            userBody.status = userConstant.STATUS_ACTIVE
            userBody.email_verified = userConstant.EMAIL_VERIFIED_FALSE

            let userData = await this.userDao.create(userBody)

            if (!userData) {
                message = "Registration Failed! Please Try again."
                return responseHandler.returnError(
                    httpStatus.BAD_REQUEST,
                    message
                )
            }

            userData = userData.toJSON()
            delete userData.password

            return responseHandler.returnSuccess(
                httpStatus.CREATED,
                message,
                userData
            )
        } catch (e) {
            logger.error(e)
            return responseHandler.returnError(
                httpStatus.BAD_REQUEST,
                "Something went wrong!"
            )
        }
    }

    /**
     * Get user
     * @param {String} email
     * @returns {Object}
     */

    isEmailExists = async (email) => {
        const message = "Email found!"
        if (!(await this.userDao.isEmailExists(email))) {
            return responseHandler.returnError(
                httpStatus.BAD_REQUEST,
                "Email not Found!!"
            )
        }
        return responseHandler.returnSuccess(httpStatus.OK, message)
    }

    getUserByUuid = async (uuid) => {
        return this.userDao.findOneByWhere({ uuid })
    }

    changePassword = async (data, uuid) => {
        let message = "Login Successful"
        let statusCode = httpStatus.OK
        let user = await this.userDao.findOneByWhere({ uuid })

        if (!user) {
            return responseHandler.returnError(
                httpStatus.NOT_FOUND,
                "User Not found!"
            )
        }

        if (data.password !== data.confirm_password) {
            return responseHandler.returnError(
                httpStatus.BAD_REQUEST,
                "Confirm password not matched"
            )
        }

        const isPasswordValid = await bcrypt.compare(
            data.old_password,
            user.password
        )
        user = user.toJSON()
        delete user.password
        if (!isPasswordValid) {
            statusCode = httpStatus.BAD_REQUEST
            message = "Wrong old Password!"
            return responseHandler.returnError(statusCode, message)
        }
        const updateUser = await this.userDao.updateWhere(
            { password: bcrypt.hashSync(data.password, 8) },
            { uuid }
        )

        if (updateUser) {
            return responseHandler.returnSuccess(
                httpStatus.OK,
                "Password updated Successfully!",
                {}
            )
        }

        return responseHandler.returnError(
            httpStatus.BAD_REQUEST,
            "Password Update Failed!"
        )
    }
}

export default UserService
