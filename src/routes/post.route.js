const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');

//demo api for posting
router.post('/post',(req,res)=>{
        /*
            now any one can post in my server 
            so i will add a logic for someone who have token only they can post
        */


        const token = req.cookies.token ; //this will give the requested token from the server 

        if(!token){
            res.status(401).json({
                message: "unauthorized user"
            })
        }
        /* still there is problem 
        if someone with wrong token also can post in our server
        so we will add a verify logic which will verify the official 
        token that was created by the server along with the jwt secret
        */
        try {
            jwt.verify(token ,process.env.JWT_SECRET) //jwt verifys our current token with jwtsecret and do its math and check 
            
        }   catch (e){
        return res.status(401).json({
            message:"unauthorized token"
        })
        } 

             console.log(req.body);
        console.log(req.cookies);
       

        res.send('post created succesfully')
})

module.exports = router;