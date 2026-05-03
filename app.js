const express= require("express")

const app = express()

app.use(express.json())

const notes=[]

app.post('/notes', (req, res) => {
    console.log(req.body);
    // Send a response back to the client!
    res.send("Note received!"); 
})

module.exports = app