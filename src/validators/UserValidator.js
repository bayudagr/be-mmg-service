import Joi from "joi"
import httpStatus from "http-status"
import ApiError from "../helpers/ApiError.js"

/* eslint-disable class-methods-use-this */
export default class UserValidator {
    userCreateValidator = async (req, res, next) => {
        // create schema object
        const schema = Joi.object({
            email: Joi.string().email().required(),
            password: Joi.string().min(6).required(),
            confirm_password: Joi.string()
                .valid(Joi.ref("password"))
                .required(),
            first_name: Joi.string(),
            last_name: Joi.string(),
        })

        // schema options
        const options = {
            abortEarly: false, // include all errors
            allowUnknown: true, // ignore unknown props
            stripUnknown: true, // remove unknown props
        }

        // validate request body against schema
        const { error, value } = schema.validate(req.body, options)

        if (error) {
            // on fail return comma separated errors
            const errorMessage = error.details
                .map((details) => {
                    return details.message
                })
                .join(", ")
            next(new ApiError(httpStatus.BAD_REQUEST, errorMessage))
        } else {
            // on success replace req.body with validated value and trigger next middleware function
            req.body = value
            return next()
        }
    }

    userLoginValidator = async (req, res, next) => {
        // create schema object
        const schema = Joi.object({
            email: Joi.string().email().required(),
            password: Joi.string().min(6).required(),
        })

        // schema options
        const options = {
            abortEarly: false, // include all errors
            allowUnknown: true, // ignore unknown props
            stripUnknown: true, // remove unknown props
        }

        // validate request body against schema
        const { error, value } = schema.validate(req.body, options)

        if (error) {
            // on fail return comma separated errors
            const errorMessage = error.details
                .map((details) => {
                    return details.message
                })
                .join(", ")
            next(new ApiError(httpStatus.BAD_REQUEST, errorMessage))
        } else {
            // on success replace req.body with validated value and trigger next middleware function
            req.body = value
            return next()
        }
    }

    checkEmailValidator = async (req, res, next) => {
        // create schema object
        const schema = Joi.object({
            email: Joi.string().email().required(),
        })

        // schema options
        const options = {
            abortEarly: false, // include all errors
            allowUnknown: true, // ignore unknown props
            stripUnknown: true, // remove unknown props
        }

        // validate request body against schema
        const { error, value } = schema.validate(req.body, options)

        if (error) {
            // on fail return comma separated errors
            const errorMessage = error.details
                .map((details) => {
                    return details.message
                })
                .join(", ")
            next(new ApiError(httpStatus.BAD_REQUEST, errorMessage))
        } else {
            // on success replace req.body with validated value and trigger next middleware function
            req.body = value
            return next()
        }
    }

    changePasswordValidator = async (req, res, next) => {
        // create schema object
        const schema = Joi.object({
            old_password: Joi.string().required(),
            password: Joi.string().min(6).required(),
            confirm_password: Joi.string().min(6).required(),
        })

        // schema options
        const options = {
            abortEarly: false, // include all errors
            allowUnknown: true, // ignore unknown props
            stripUnknown: true, // remove unknown props
        }

        // validate request body against schema
        const { error, value } = schema.validate(req.body, options)

        if (error) {
            // on fail return comma separated errors
            const errorMessage = error.details
                .map((details) => {
                    return details.message
                })
                .join(", ")
            next(new ApiError(httpStatus.BAD_REQUEST, errorMessage))
        } else {
            // on success replace req.body with validated value and trigger next middleware function
            req.body = value
            return next()
        }
    }
}
