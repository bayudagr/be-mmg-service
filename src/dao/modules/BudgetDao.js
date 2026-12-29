import { dbTablesConstant } from "../../config/constant.js"
import db from "../../config/knexClient.js"
import Query from "../../utils/query/query.js"

const { TMBUDGET } = dbTablesConstant

export default class BudgetDao {
    getBudgetList = async (search = "") => {
        const columns = {
            BudgetCode: "budget_code",
            BudgetName: "budget_name_en",
        }
        const dataSet = db(TMBUDGET).select(columns)

        if (search.length > 0) {
            dataSet.where((qs) => {
                qs.whereILike("budget_code", search).orWhereILike(
                    "budget_name_en",
                    search
                )
            })
        }

        const { method, sql, bindings } = dataSet.toSQL()
        const query = new Query()
        const r = await query.getDataList({ method, sql, bindings })
        return r
    }
}
