const express = require('express');

const app= express();

app.get('/',(req,res)=>
{
    res.send("Hello from Kabirs Server")
});

app.get("/kasha",(req,res)=>
{
    res.send("Hi I am Kabir, welcome to my life")
});

app.listen(2302,()=>
{
    console.log("Server is up and runnning on port 2302")
});