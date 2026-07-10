require('dotenv').config();
const express = require('express');
const connectDB=require('./db');
const app = express();

app.use(express.json());


connectDB();


app.get('/',(req,res)=>{
    res.send('API is running and database is connected!');
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});