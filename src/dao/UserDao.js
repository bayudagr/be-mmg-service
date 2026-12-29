import SuperDao from "./SuperDao.js"
import models from "../models/index.js"

const User = models.user

class UserDao extends SuperDao {
    constructor(db) {
        super(User)
        this.db = db
    }

    findByEmail = async (email) => {
        return User.findOne({ where: { email } })
    }

    isEmailExists = async (email) => {
        return User.count({ where: { email } }).then((count) => {
            if (count !== 0) {
                return true
            }
            return false
        })
    }

    createWithTransaction = async (user, transaction) => {
        return User.create(user, { transaction })
    }
}

export default UserDao
