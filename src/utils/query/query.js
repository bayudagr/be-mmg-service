import { pool } from "../../config/knexClient.js"

/**
 * A utility class for executing SQL queries using a MySQL connection pool and formatting the results.
 *
 * This class abstracts raw SQL execution via `mysql2/promise` and provides multiple
 * convenience methods to extract:
 * - column names
 * - row data
 * - a combined tabular API-friendly format
 *
 * @class
 */
class Query {
    constructor() {
        /**
         * @private
         * @type {import('mysql2/promise').Pool}
         */
        this.pool = pool
    }

    /**
     * Executes the SQL query using the connection pool.
     *
     * @returns {Promise<[any[], import('mysql2').FieldPacket[]]>} The raw result from `pool.execute()` — a tuple of `[rows, fields]`.
     */
    async execQuery({ method, sql, bindings = [], trx = this.pool }) {
        const _r = await this.pool.execute(sql, bindings)
        return _r
    }

    async execRaw({ method, sql, bindings = [], trx = this.pool }) {
        const _r = await trx.query(sql)
        return _r
    }

    /**
     * Retrieves the column names from the executed query result.
     *
     * @returns {Promise<string[]>} An array of column names.
     */
    async getColumnList({ method, sql, bindings = [], trx = this.pool }) {
        const [_, fields] = await this.execQuery({
            method,
            sql,
            bindings,
            trx,
        })
        const _c = fields.map((field) => field.name)
        return _c
    }

    /**
     * Retrieves the row data from the executed query result.
     *
     * @returns {Promise<Object[]>} An array of row objects (e.g., `{ col1: value1, col2: value2 }`).
     */
    async getDataList({ method, sql, bindings = [], trx = this.pool }) {
        const [data, _] = await this.execQuery({
            method,
            sql,
            bindings,
            trx,
        })
        const _d = data
        return _d
    }

    /**
     * Formats the query result into a tabular structure suitable for API responses.
     *
     * @returns {Promise<{ COLUMN: string[], LIST: any[][] }>} An object with:
     * - `COLUMN`: list of column names
     * - `LIST`: array of row values (in array form, matching the column order)
     */
    async formatDataAPI({
        method,
        sql,
        bindings = [],
        trx = this.pool,
    } = props) {
        const [data, fields] = await this.execQuery({
            method,
            sql,
            bindings,
            trx,
        })
        const _arrColumns = fields.map((field) => field.name)
        const _arrData = data.map((obj) => _arrColumns.map((col) => obj[col]))

        return { COLUMN: _arrColumns, LIST: _arrData }
    }
}

export default Query
