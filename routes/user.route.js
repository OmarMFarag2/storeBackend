
const express = require('express');
const router = express.Router();
const {createUser,getUsers,updateUser} = require('../controllers/user.controller');
const {authanticate} = require('../middlewares/auth.middleware')
const {authorize} = require('../middlewares/role.middleware');

router.post('/',createUser('user'));
router.get('/',getUsers);
router.post('/updateUser',updateUser);

router.post('/createadmin',createUser('admin'));

module.exports= router; 