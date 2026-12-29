import moment from "moment"
import TransactionDao from "../../dao/modules/TransactionDao.js"
import { generateCode } from "#helpers/document.js"

export default class TransactionService {
    constructor() {
        this.transactionDao = new TransactionDao()
    }

    getList = async (param) => {
        const dataBody = param
        const { period_code, daterange } = dataBody
        try {
            const periodList = await this.transactionDao.getPeriodList(
                period_code,
                daterange,
            )
            const transactionList =
                await this.transactionDao.getTransactionList(
                    period_code,
                    daterange,
                )

            const list = periodList?.map((period) => {
                const tmpTransactions =
                    transactionList?.filter(
                        (item) => item.PeriodCode === period.PeriodCode,
                    ) || []
                return (
                    {
                        period_code: period.PeriodCode,
                        period_month: moment(period.ReferenceDate).month() + 1,
                        period_year: moment(period.ReferenceDate).year(),
                        transactions: tmpTransactions?.map((transaction) => {
                            return {
                                budget_code: transaction.BudgetCode,
                                budget_name: transaction.BudgetName,
                                transact_amount:
                                    transaction.Type === "D"
                                        ? transaction.TransactAmount * -1
                                        : transaction.TransactAmount,
                                transact_date: transaction.TransactDate,
                                type: transaction.Type,
                                remark: transaction.Remark,
                            }
                        }),
                    } || []
                )
            })
            return list
        } catch (err) {
            throw err
        }
    }

    add = async (param) => {
        const dataBody = param
        const {
            period_code,
            budget_code,
            transact_amount,
            transact_date,
            type,
            remark,
        } = dataBody

        try {
            const transactCode = await generateCode("TRANSACT_CODE")
            const checkCode = await this.transactionDao.checkTransactCode(
                transactCode,
            )

            if (checkCode?.length > 0) {
                throw new Error("Transaction code already exists")
            }

            const transaction = {
                TransactCode: transactCode,
                PeriodCode: period_code,
                BudgetCode: budget_code,
                TransactAmount: transact_amount,
                TransactDate: moment(transact_date).format(
                    "YYYY-MM-DD HH:mm:ss",
                ),
                TransactType: type,
                Remark: remark,
            }
            const result = await this.transactionDao.insert(transaction)

            return result
        } catch (err) {
            throw err
        }
    }

    edit = async (param) => {
        const dataBody = param
        const {
            period_code,
            transact_code,
            budget_code,
            transact_amount,
            transact_date,
            type,
            remark,
        } = dataBody

        try {
            const transaction = {
                TransactCode: transact_code,
                PeriodCode: period_code,
                BudgetCode: budget_code,
                TransactAmount: transact_amount,
                TransactDate: moment(transact_date).format(
                    "YYYY-MM-DD HH:mm:ss",
                ),
                TransactType: type,
                Remark: remark,
            }
            const result = await this.transactionDao.update(transaction)

            return result
        } catch (err) {
            throw err
        }
    }
}
