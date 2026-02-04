const express = require('express');
const cors=require('cors');
require("dotenv").config();
const connectDB=require('./config/db');
connectDB();


const app=express();
app.use(express.json());
app.use(cors())
app.use("/api/auth",require("./routes/authRoutes"));
app.use("/api/products",require("./routes/productRoutes"));

app.listen(5000,()=> console.log("Server Running on port 5000"))