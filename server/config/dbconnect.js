const mongoose = require('mongoose');

const dbconnect = async () =>{
    try{
        const connect = await mongoose.connect(process.env.CONNECTION_STRING)
        console.log("Database Connected: ", connect.connection.host, connect.connection.name);

    }
    catch(err){
        console.log("Database Connect failed, try again : ", err.message);
        process.exit(1);
    }
}
module.exports = dbconnect;