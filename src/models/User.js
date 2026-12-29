import { dbTablesConstant } from "../config/constant.js"

export default () => {
    const { TMUSER } = dbTablesConstant

    class User {
        static objName = "User"

        static objModel = {
            ACCESS: "app.user",
            TABLES: { a: TMUSER },
            TABLE_ORDER: ["a"],
            FIELDS: {
                LIST: ["a.username", "a.nickname"],
            },
            ALIASES: {
                LIST: ["username", "nickname"],
            },
            PKEY: ["username"],
            MODULE: "Transactions",
        }

        constructor(data) {
            Object.assign(this, data)
        }
    }
    return User
}
