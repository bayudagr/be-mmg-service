import { dbTablesConstant } from "../../config/constant.js"
import db from "../../config/knexClient.js"
import Query from "../../utils/query/query.js"

const { TMDOCPATTERN } = dbTablesConstant

export default class UtilsDao {
    getDocPattern = async (doc_code) => {
        const columns = {
            DocCode: "doc_code",
            DocName: "doc_name",
            Pattern: "pattern",
            Sequence: "sequence",
            ResetType: "reset_type",
        }
        const { method, sql, bindings } = db(TMDOCPATTERN)
            .select(columns)
            .where({ doc_code: doc_code })
            .toSQL()
        const query = new Query()
        const r = await query.getDataList({ method, sql, bindings })
        return r
    }
}
