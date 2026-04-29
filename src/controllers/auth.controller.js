//auth.controller for the all the logics for the api 

const app = require("../app");
const userModel = require("../models/user.model")
//importing jwt 
const jwt = require('jsonwebtoken');
require('dotenv').config()

async function registerUser(req,res){

    const {userName , email , password}= req.body; //destructuring the input taken from the body
    
   
      //as we have made the email unique so when ever we are trying to make a new user it gives us E11000 duplicate key error collection:
    //checking if unique emails exists or not
    const isUserExists = await userModel.findOne({
        email
    })
        //checks if the user exists then gives 409 err
        if(isUserExists){
            res.status(409).json({
                message:"User already Exists"
            })
        }
   
   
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

    //we are storing the token of the user in the cookie storage of the website 
    res.cookie('token',token); 

 
    res.status(201).json({
        mesage:"user registered succesfully",
        user,
    })


    }
//we are sending the token which was given by our jwt and the server
//now we are sendint that unique token back from the server which was saved in cookie 
async function getUser(req,res){
    res.json({
        message:"got the user data",
        userToken: req.cookies
    })
}



module.exports = { registerUser ,getUser } //destructing and sending as a object to the auth.routes