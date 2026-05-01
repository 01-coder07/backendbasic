require('dotenv').config()
const express = require('express')
const app = express()
const port = 4000

app.get('/',(req,res)=>{
    res.send('Server is working!')
})

app.get('/twitter',(req,res)=>{
    res.send('Hi , This is twitter server')
})

app.get('/login',(req,res)=>{
    res.send('<h1>Please Login to Continue</h1>')
})

app.listen(process.env.PORT,(req,res)=>{
  console.log(`Server is running on ${port}`);
})

