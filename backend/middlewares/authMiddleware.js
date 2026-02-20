const jwt=require("jsonwebtoken")

const authMiddleware=(req,res,next)=>
{
    let token=req.header("Authorization");

    if(!token)
    {
        return res.status(401).send("No token,Access Denied");
    }

    // Remove "Bearer " prefix if present
    if(token.startsWith("Bearer "))
    {
        token=token.slice(7);
    }

    try
    {
        const decoded=jwt.verify(token,process.env.JWT_SECRET);
        req.user=decoded;
        next();
    }
    catch (error)
    {
        res.status(400).send("Invalid Token");
    }
};
module.exports=authMiddleware;