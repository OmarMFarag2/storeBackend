const express = require('express')
const router = express.Router()
const {getCategories, addCategory, deleteCategory} = require('../controllers/category.controller')
const upload = require('../middlewares/upload.middleware')

router.get('/',getCategories)
router.post('/addCategory',upload.single('thumbnail'),addCategory)
router.post('/deleteCategory',deleteCategory)

module.exports = router