const express = require("express")
const cors = require("cors")
const helmet = require("helmet")
const morgan = require("morgan")
const cookieParser = require("cookie-parser")
const authRoutes = require("./routes/auth.routes")
const prisma = require("./config/db")
const categoryRoutes = require("./routes/category.route")

const app = express()

app.use(helmet())
app.use(cors())
app.use(express.json())
app.use(cookieParser())
app.use(morgan("dev"))
app.use("/api/auth", authRoutes)
app.use("/api/categories", categoryRoutes)

app.get("/", (req, res) => {
res.json({ message: "Ecommerce API running" })
})


module.exports = app