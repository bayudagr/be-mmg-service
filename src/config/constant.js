export const userConstant = {
    EMAIL_VERIFIED_TRUE: 1,
    EMAIL_VERIFIED_FALSE: 0,
    STATUS_ACTIVE: 1,
    STATUS_INACTIVE: 0,
    STATUS_REMOVED: 2,
}
export const verificationCodeConstant = {
    TYPE_EMAIL_VERIFICATION: 1,
    TYPE_RESET_PASSWORD: 2,
    STATUS_NOT_USED: 0,
    STATUS_USED: 1,
}

export const dbTablesConstant = {
    TMUSER: "TMUSER",
    TLTOKENSESS: "TLTOKENSESS",
    TMDOCPATTERN: "TMDOCPATTERN",
    TMBUDGET: "TMBUDGET",
    TMTRANSPERIOD: "TMTRANSPERIOD",
    TDTRANSACTION: "TDTRANSACTION",
}

export const defaultSuccessResponse = "OK"
export const defaultErrorResponse = "Something went wrong!"
