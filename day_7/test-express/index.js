const express = require('express');//import express
const app = express();//create an express app
const port = 3000;//set the port


const details=[
    {
        "name": "kishore",
        "age": 21,
        "dept": "ECE"
    }
]

//get request ----> one kind of api
app.get('/details', (req,res)=>{
    res.json(details)
})

//post request example
app.post('/details', (req,res)=>{
    res.send("Hello from post request")
})

//put request example
app.put('/details', (req,res)=>{
    res.send("Hello from put request")
})

//delete request example
app.delete('/details', (req,res)=>{
    res.send("Hello from delete request")
})

app.listen(port, () => {
  console.log(`Server is running on ${port}`);
});