import { generateCode } from "#helpers/document.js"
import { dbTablesConstant } from "../../config/constant.js"
import db from "../../config/knexClient.js"
import Query from "../../utils/query/query.js"

const { TDTRANSACTION, TMBUDGET, TMTRANSPERIOD } = dbTablesConstant

export default class TransactionDao {
    getPeriodList = async (period_code = "", daterange = []) => {
        const columns = {
            PeriodCode: "period_code",
            ReferenceDate: "reference_date",
        }
        const dataSet = db(TMTRANSPERIOD)
            .select(columns)
            .orderBy("reference_date", "desc")

        if (period_code.length > 0) {
            dataSet.where({ period_code: period_code })
        }

        if (daterange.length > 0) {
            dataSet.whereBetween("reference_date", daterange)
        }

        const { method, sql, bindings } = dataSet.toSQL()
        const query = new Query()
        const r = await query.getDataList({ method, sql, bindings })
        return r
    }

    getTransactionList = async (period_code = "", daterange = []) => {
        const columns = {
            PeriodCode: "a.period_code",
            ReferenceDate: "c.reference_date",
            BudgetCode: "a.budget_code",
            BudgetName: "b.budget_name_en",
            TransactAmount: "a.transact_amount",
            TransactDate: "a.transact_date",
            Type: "a.transact_type",
            Remark: "a.remark",
        }
        const dataSet = db
            .select(columns)
            .from({ a: TDTRANSACTION })
            .join({ b: TMBUDGET }, { "b.budget_code": "a.budget_code" })
            .join({ c: TMTRANSPERIOD }, { "c.period_code": "a.period_code" })
            .orderBy([
                { column: "c.reference_date", order: "desc" },
                { column: "a.transact_date", order: "asc" },
            ])

        if (period_code.length > 0) {
            dataSet.where({ "a.period_code": period_code })
        }

        if (daterange.length > 0) {
            dataSet.whereBetween("c.reference_date", daterange)
        }

        const { method, sql, bindings } = dataSet.toSQL()
        const query = new Query()
        const r = await query.getDataList({ method, sql, bindings })
        return r
    }

    checkTransactCode = async (transactCode) => {
        const { method, sql, bindings } = db(TDTRANSACTION)
            .select({ TransactCode: "transact_code" })
            .where("transact_code", transactCode)
            .toSQL()
        const query = new Query()
        const r = await query.getDataList({ method, sql, bindings })
        return r
    }

    insert = async (transaction) => {
        const {
            TransactCode,
            PeriodCode,
            BudgetCode,
            TransactAmount,
            TransactDate,
            TransactType,
            Remark,
        } = transaction

        const data = {
            transact_code: TransactCode,
            period_code: PeriodCode,
            budget_code: BudgetCode,
            transact_amount: TransactAmount,
            transact_date: TransactDate,
            transact_type: TransactType,
            remark: Remark,
        }
        const result = await db.transaction(async (trx) => {
            const r = await trx(TDTRANSACTION).insert(data)
            return r
        })
        return result
    }

    update = async (transaction) => {
        const {
            TransactCode,
            PeriodCode,
            BudgetCode,
            TransactAmount,
            TransactDate,
            TransactType,
            Remark,
        } = transaction

        const result = await db.transaction(async (trx) => {
            const r = await trx(TDTRANSACTION)
                .where("transact_code", TransactCode)
                .andWhere("period_code", PeriodCode)
                .update({
                    transact_amount: TransactAmount,
                    transact_date: TransactDate,
                    transact_type: TransactType,
                    remark: Remark,
                })
            return r
        })
        return result
    }
}
