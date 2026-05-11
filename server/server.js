const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const cookieParser = require("cookie-parser");

const app = express();

app.use(cors());
app.use(express.json());
app.use(cookieParser());

mongoose.connect("mongodb://127.0.0.1:27017/insuranceDB")
.then(()=>console.log("MongoDB Connected"));

app.use("/api/plans", require("./routes/plans"));
app.use("/api/track", require("./routes/tracking"));

app.get("/", (req,res)=> res.send("API Running"));

app.listen(5000, ()=>console.log("Server running on port 5000"));
