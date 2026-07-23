
const express = require('express');
const router = express.Router();
const {getCart,saveCart} = require('../controllers/cart.controller');
const {authanticate} = require('../middlewares/auth.middleware')
const {authorize} = require('../middlewares/role.middleware');

router.post('/saveCart',authanticate,saveCart);
router.get('/',authanticate,authorize('user'),getCart);

module.exports= router; 