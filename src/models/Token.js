import { dbTablesConstant } from "../config/constant.js"

export default () => {
    const { TLTOKENSESS } = dbTablesConstant

    class Token {
        static objName = "Token"

        static objModel = {
            ACCESS: "app",
            TABLES: { a: TLTOKENSESS },
            TABLE_ORDER: ["a"],
            FIELDS: {
                LIST: [
                    "a.seq_id",
                    "a.user_id",
                    "a.token",
                    "a.type",
                    "a.expired_date",
                    "a.blacklisted",
                ],
                SELECT: [
                    "a.user_id",
                    "a.token",
                    "a.type",
                    "a.expired_date",
                    "a.blacklisted",
                ],
            },
            PKEY: ["seq_id"],
            MODULE: "Auth",
        }

        constructor(data) {
            Object.assign(this, data)
        }
    }
    return Token
}
