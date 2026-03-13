const express = require("express")
require("dotenv").config()

// const productRoutes = require("./routes/productRoutes")
// const authRoutes = require("./routes/authRoutes")
// const orderRoutes = require("./routes/orderRoutes")
const productRoutes = require("./routes/productRoutes")
const orderRoutes = require("./routes/orderRoutes")
const authRoutes = require("./routes/authRoutes")

const app = express();

app.use(express.json())

app.use("/auth", authRoutes)
app.use("/products", productRoutes)
app.use("/orders", orderRoutes)

app.listen(process.env.PORT, () => {
    console.log(`Server running on ${process.env.PORT}`)
})