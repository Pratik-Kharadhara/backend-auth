const express = require('express');
const router = express.Router(); 
const authController = require('../controllers/auth.controller')


//now using this router we can define our api
router.post("/register",authController.registerUser);




module.exports = router ;