const express = require('express');
const noteModel= require("./models/notes.model")


const app = express();
app.use(express.json());

app.post("/notes", async (req ,res )=>{
c
    const data = req.body 
    await noteModel({
        title : title.data,
        description : decription.data,
    })

    res.status(201).json({
        message:"Note Created"
    })

})

app.get("/notes", async(req,res)=>{

    const notes = await noteModel.find()

    res.status(200)({
        message:"Notes Fetched Sucessfully"
    })
})

app.delete("/notes/:id", async (req,res)=>{

    const id = req.params.id

    await noteModel.findOneAndDelete({
        _id : id
    })

    res.status(200)({
        message:"Notes Deleted Sucessfully"
    })

})



module.exports = app