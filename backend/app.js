const express = require('express')
const app = express()
const port = 3000;

const getProductsRouter = require('./routes/getProductsRoutes')
const {connectionDB} = require('./controllers/connectDB')
app.use('/api',getProductsRouter)

connectionDB();
app.use(express.json({limit:"5mb"}))
app.use(express.urlencoded({extended: true}))
app.use(express)

app.listen(port,()=> console.log(`your app is running on ${port}`))