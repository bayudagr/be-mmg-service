import UtilsDao from "../dao/global/UtilsDao.js"

const resolvers = {
    YYYY: ({ date }) => date.getFullYear().toString(),
    MM: ({ date }) => String(date.getMonth() + 1).padStart(2, "0"),
    DD: ({ date }) => String(date.getDate()).padStart(2, "0"),
    // X: ({ sequence, length }) => String(sequence).padStart(length, "0"),
}

export const generateCode = async (
    docCode,
    options = { date: new Date(), next: true, increment: true },
) => {
    const utilsDao = new UtilsDao()
    const docs = await utilsDao.getDocPattern(docCode)
    const { date, next, increment } = options

    if (docs?.length < 1) {
        throw new Error(`Document is not found`)
    }

    const doc = docs[0]

    const pattern = doc.Pattern || ""
    let sequence = doc.Sequence || 0
    if (next) {
        sequence = sequence + 1
    }

    const fixedKeys = Object.keys(resolvers).sort((a, b) => b.length - a.length)
    const context = { date, sequence, variables: {} }

    // Resolve multi tokens in one pattern
    const resolveGroup = (group) => {
        let codeString = ""
        let i = 0

        while (i < group.length) {
            const fixed = fixedKeys.find((k) => group.startsWith(k, i))
            if (fixed) {
                codeString += resolvers[fixed]({ ...context })
                i += fixed.length
                continue
            }

            if (group[i] === "X") {
                let count = 0
                while (group[i + count] === "X") {
                    count++
                }
                codeString += String(sequence).padStart(count, "0")
                i += count
                continue
            }

            codeString += group[i]
            i++
        }
        return codeString
    }

    const newCode = pattern.replace(/\[([A-Z0-9]+)\]/g, (_, group) =>
        resolveGroup(group),
    )

    return newCode
}
