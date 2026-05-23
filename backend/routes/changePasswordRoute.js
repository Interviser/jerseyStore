const express = require('express')
const { changePassword } = require('../controllers/changePassword')
const router = express.Router()
router.put('/changePassword',changePassword)