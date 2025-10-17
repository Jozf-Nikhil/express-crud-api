const express = require("express");
const app = express();
const port = 3000;

app.use(express.json());

const products = [
    {name: 'Laptop', id: 1, quantity: 5},
    {name: 'Desktop', id: 2, quantity: 35},
    {name: 'Tab', id: 3, quantity: 6},
    {name: 'Phone', id: 4, quantity: 45},
]

app.get("/", (req, res) => {
    res.send("Hello, world! Express server is running.");
});

app.get('/products', (req,res)=> {
    res.json(products);
})

app.get('/products/:id', (req,res)=> {
    const id = parseInt(req.params.id);
    // res.send(`Product Id is ${id}`)
    const product = products.find(p => p.id === id);
    if (product){
        res.json(product)
    }else {
        res.status(404).json({message: "product not found"})
    }
})

app.post('/products', (req,res) => {
    const {name, quantity} = req.body;
    const newProduct = {
        id : products.length + 1,
        name,
        quantity
    }
    products.push(newProduct);
    res.json(newProduct)
})

app.put('/products/:id', (req,res)=> {
    const id = parseInt(req.params.id);
    const { name, quantity } = req.body; 
    const product = products.find(p => p.id === id);
    
    if(!product){
        return res.status(404).json({message: "Product not found"})
    }
    if (name != undefined){
        product.name = name
    }
    if (quantity != undefined) {
        product.quantity = quantity
    }
    res.json(product);
})

app.delete('/products/:id', (req, res)=> {
    const id = parseInt(req.params.id);
    const index = products.findIndex(p => p.id === id);

    if(index != -1){
        const deleteProudct = products.splice(index, 1);
        res.json({message:"product deleted successfully",deleteProudct})
    }else {
        res.status(404).json({message:`product not found at ID ${id}`})
    }
})

app.listen(port, () => {
  console.log(`Server listening at http://localhost:${port}`);
});
