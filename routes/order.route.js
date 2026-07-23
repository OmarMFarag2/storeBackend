const express = require('express')
const router = express.Router()
const {addOrder, editStatus, cancelOrder} = require('../controllers/order.controller')
const { authorize } = require('../middlewares/role.middleware')
const { authanticate } = require('../middlewares/auth.middleware')

router.post('/placeOrder',addOrder)
router.post('/editStatus',authorize,authanticate("admin"),editStatus)
router.post('/cancelOrder',cancelOrder)

module.exports = router