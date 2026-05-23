const express = require("express")
const { uploadProduct } = require("../controllers/uploadProduct")
const router = express.Router()


router.post('/uploadProduct', uploadProduct)