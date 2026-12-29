// import mongoose
const mongoose=require('mongoose')


const connectionString = process.env.connectionString

//  assign connection string to a variable  (process.env.connectionString)

mongoose.connect(connectionString).then(()=>{
    console.log("mongoDB connected");
    
}).catch(err=>{
    console.log("mongoDB connection ERROR",err);
    
})