const express=require("express");
const Product=require("../models/product")
const auth=require("../middlewares/authMiddleware");

const router=express.Router();
router.get("/",auth,async (req,res)=>
{
    const products=await Product.find();
    res.json(products);
})

router.post("/",auth ,async (req,res)=>
{
    const product=new Product(req.body);
    await product.save();
    res.send("Product Added");
})

module.exports=router;