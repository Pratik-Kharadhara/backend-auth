//auth.controller for the all the logics for the api 

const app = require("../app");
const userModel = require("../models/user.model")
//importing jwt 
const jwt = require('jsonwebtoken');
require('dotenv').config()

async function registerUser(req,res){

    const {userName , email , password}= req.body; //destructuring the input taken from the body
    //creating a user 
    const user = await userModel.create({
        userName , 
        email ,
        password
    })

    //creating a token 
    const token = jwt.sign({ //jwt.sign helps to create a token but it requires 2 things
        /*1. user data which needs to be unique (here mongoDB's _id)
        2. jwt secret which we can get from the jwt website
        */
            id:user._id 
    }, process.env.JWT_SECRET)

    res.status(201).json({
        mesage:"user registered succesfully",
        user,
        token
    })


    }




module.exports = { registerUser } //destructing and sending as a object to the auth.routes