const mongoose = require("mongoose")

const connectionDB = async()=>{
    try{
    const connection = await mongoose.connect("mongodb://localhost:27017/jersey_store")
    if(connection){
       return console.log("connection is successfully done")
    }
    console.log("something went wrong with the connection")
}
catch(err){
    console.log(err)
}
}

module.exports = {connectionDB}