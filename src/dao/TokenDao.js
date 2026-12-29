import SuperDao from "./SuperDao.js"
import models from "../models/index.js"

const Token = models.token

class TokenDao extends SuperDao {
    constructor() {
        super(Token)
    }

    static async findOne(where) {
        return Token.findOne({ where })
    }

    static async remove(where) {
        return Token.destroy({ where })
    }
}

export default TokenDao
