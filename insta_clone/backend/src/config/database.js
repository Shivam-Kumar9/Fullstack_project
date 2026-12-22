const mongoose = require('mongoose')

const connectToDB = ()=>{
     mongoose.connect(process.env.MONOGO_URI)
    .then(()=>{
        console.log('connected to DB');
    })
}   

module.exports = connectToDB