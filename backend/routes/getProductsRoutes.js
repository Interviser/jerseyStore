const express = require('express')
const { getProducts } = require('../controllers/getProducts')
const router = express.Router()

router.get('/getProducts', getProducts)

module.exports = router;