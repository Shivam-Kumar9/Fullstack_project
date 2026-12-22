require('dotenv').config()

const app = require('./src/app')
const connectToDB = require('./src/config/database')






app.listen(3001,()=>{
    console.log('server is running in 3001');
    connectToDB()
})