//create a folder server  

// 1. npm init -y    (create package.json)
//2.installl 3rd party libraries(.env,express,mongoose)-will get node-modules,packages
//3.create server.js  file

// to connect mongodb before starting the server
require('dotenv').config()



//4.import express
const express = require('express')

const cors = require('cors')

const petRoute = require('./routes/petRoute')
require('./config/db')


//5 create server/app using express
const server = express()


server.use(cors())
server.use(express.json())
server.use(petRoute)




// to import db.js in server 



// 7. doing the routing using server.get
server.get('/',(req,res)=>{
    res.send("welcome")
})
server.get('/about',(req,res)=>{
    res.send("welcome to about")
})



//6.  listen server and where it is running
server.listen(4000,()=>{
console.log("server running on the port 4000");
})

