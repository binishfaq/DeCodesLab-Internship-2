const express = require('express');
require('dotenv').config();
const connectDB = require('./config/db')
const app = express();
const cors = require('cors');
const PORT = process.env.PORT || 3000;
app.use(express.json());
app.use(cors());

connectDB();

app.get('/', (req,res)=>{
    res.status(200).send({success: true, msg: "EMS server"})
})

app.use('/api/register', require('./router/api/register.router'))
app.use('/api/login', require('./router/api/login.router'))
app.use('/api/profile', require('./router/api/profile.router'))


app.listen(PORT, ()=>{
    console.log(`Server is running on http://localhost:${PORT}`);
    
})