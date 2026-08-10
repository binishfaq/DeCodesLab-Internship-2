const mongoose = require('mongoose');
require('dotenv').config()
const connectDB = async()=>{
    try {
        const connect = await mongoose.connect(process.env.MONGODB_URL);
    console.log('DataBase is Connected Successfully...!!!!')
    } catch (error) {
        console.error(error.msg)
        process.exit(1);
    }
}
module.exports =  connectDB;