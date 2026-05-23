const express = require('express')
const { searchProduct } = require('../controllers/searchProduct')
const router = express.Router()

router.get('/searchProducts/:productName',searchProduct)