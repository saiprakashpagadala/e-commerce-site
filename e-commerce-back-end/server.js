const express = require("express");

const app = express();

//Middleware
app.use(express.json());

//routes
app.get("/",(req, res)=>{
    res.send("E-commerce backend server running 🚀");
});

//Start Server
const PORT = 5000;

app.listen(PORT,()=>{
  console.log(`✅ Server running on http://localhost:${PORT}`);
});