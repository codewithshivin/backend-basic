const mongoose = require('mongoose')

async function connectDB(){
    await mongoose.connect("mongodb+srv://backend1user:iYd92cHp7pmrL5Pv@backend1.iugubdi.mongodb.net/backendDB")

    console.log("Connected to Database")
}


module.exports = connectDB