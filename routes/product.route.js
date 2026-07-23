const express = require('express')
const router = express.Router()
const Product = require("../models/product.model")
const { addProduct, getAllProductsByPages, getProductsByCategory, getProductBySlug } = require('../controllers/product.controller')
const upload = require('../middlewares/upload.middleware')
const paginate = require('../middlewares/paginate.middleware')

router.post('/addProduct',upload.array("imgs",4),addProduct)
router.get('/',paginate(Product,["subCategory","category"]),getAllProductsByPages)
router.get('/getProductsByCategory',getProductsByCategory)
router.get('/:slug',getProductBySlug)

module.exports = router