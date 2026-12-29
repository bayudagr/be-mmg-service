import fs from "fs"
import path from "path"
import { fileURLToPath, pathToFileURL } from "url"

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const basename = path.basename(__filename)
// eslint-disable-next-line import/no-dynamic-require
const proxyObject = {}

const files = fs.readdirSync(__dirname).filter((file) => {
    return (
        file.indexOf(".") !== 0 && file !== basename && file.slice(-3) === ".js"
    )
})

await Promise.all(
    files.map(async (file) => {
        // eslint-disable-next-line global-require,import/no-dynamic-require
        const module = await import(
            pathToFileURL(path.join(__dirname, file)).href
        )
        const model = module.default()
        proxyObject[model.objName.toLowerCase()] = model
    })
)

export default proxyObject
