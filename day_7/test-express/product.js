const express = require('express');//import express
const app = express();//create an express app
const port = 3001;//set the port


//importingg mong
const mongoose = require('mongoose');

const cors = require('cors');

mongoose.connect('mongodb://localhost:27017/mernDB').then(()=>{
    console.log("MongoDB connected successfully");
}).catch((err)=>{
    console.log("MongoDB connection failed", err);
})

app.use(express.json());//middleware to parse json data
app.use(cors());

const productSchema = new mongoose.Schema({
    name: String,
    price: Number,
    description: String
})

const Products = mongoose.model('Products', productSchema);

app.post('/products',(req, res) => {
    const product = new Products({
        name: req.body.name,
        price: req.body.price,
        description: req.body.description
    });
    product.save()
    res.send(product);
});

app.get('/products', async (req, res) => {
    const products = await Products.find();
    res.send(products);
});

app.listen(port, () => {
  console.log(`Server is running on port: ${port}`);
});