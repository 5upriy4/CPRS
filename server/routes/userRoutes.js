const express=require("express");

const bcrypt=require("bcryptjs");

const jwt=require("jsonwebtoken");

const User=require("../models/user");

const router=express.Router();


// Register

router.post("/register",

async(req,res)=>{

try{

const {name,email,password}=req.body;

if (!name || !email || !password) {
    return res.status(400).json({ error: "Name, email, and password are required." });
}

const existingUser = await User.findOne({email});
if(existingUser){
    return res.status(400).json({error: "Email already registered"});
}

const hashedPassword=
await bcrypt.hash(
password,
10
);

const user=
new User({

name,
email,
password:hashedPassword

});

await user.save();

res.status(201).json({message: "User Registered"});

}

catch(error){

res.status(500).json({error: error.message});

}

});


// Login

router.post("/login",

async(req,res)=>{

try{

const {email,password}=req.body;

if (!email || !password) {
    return res.status(400).json({ error: "Email and password are required." });
}

const user=
await User.findOne(
{email}
);

if(!user){

return res.status(404).json({error: "User not found"});

}

const isMatch=
await bcrypt.compare(
password,
user.password
);

if(!isMatch){

return res.status(401).json({error: "Wrong password"});

}

const jwtSecret = process.env.JWT_SECRET;
if (!jwtSecret) {
    return res.status(500).json({ error: "Authentication secret is not configured." });
}

const token=
jwt.sign(

{id:user._id},

jwtSecret

);

res.json({token});

}

catch(error){

res.status(500).json({error: error.message});

}

});

module.exports=router;