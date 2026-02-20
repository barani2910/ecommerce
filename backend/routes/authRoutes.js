const express=require("express");
const bcrypt=require("bcryptjs");
const jwt=require("jsonwebtoken")
const User=require("../models/user");

const router=express.Router();

router.post("/signup",async (req,res)=>
{
    const {name,email,password}=req.body;
    const hashedpassword= await bcrypt.hash(password,10);

    const user=new User(
        {
            name,
            email,
            password:hashedpassword
        }
    );

    await user.save();
    res.send("User Registered");
})


router.post("/login",async (req,res)=>
{
    const {email,password}=req.body;

    const user=await User.findOne({email});
    if(!user)
    {
        return res.status(400).send("User Not Found");
    }

    const ismatch= await bcrypt.compare(password,user.password);
    if(!ismatch)
    {
        return res.status(400).send("Wrong Password");
    }

    const token=jwt.sign(
        {id:user._id},
        process.env.JWT_SECRET,
        {expiresIn:"1h"}
    )

    res.json({token});
})

module.exports=router;