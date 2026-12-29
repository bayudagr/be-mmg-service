import UtilsDao from "#dao/global/UtilsDao.js"

export default class UtilsService {
    constructor() {
        this.utilsDao = new UtilsDao()
    }

    getDoc = async (param) => {
        const dataBody = param
        const { doc_code } = dataBody
        const docs = await this.utilsDao.getDocPattern(doc_code)

        if (docs?.length < 1) {
            throw new Error(`Document is not found`)
        }

        const doc = docs[0]

        return doc
    }
}
