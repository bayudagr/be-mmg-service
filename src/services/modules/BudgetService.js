import BudgetDao from "#dao/modules/BudgetDao.js"

export default class BudgetService {
    constructor() {
        this.budgetDao = new BudgetDao()
    }

    get = async (param) => {
        const dataBody = param
        const { search } = dataBody
        try {
            const budgetList = await this.budgetDao.getBudgetList(search)
            return budgetList
        } catch (err) {
            throw err
        }
    }
}
