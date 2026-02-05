import exp from 'express'

// create mini express router
export const productApp = exp.Router()

let products = []

//  GET all products
productApp.get('/products', (req, res) => {
    res.status(200).json({ 
        message: "All products", 
        payload: products 
    })
})

//  GET product by id
productApp.get('/products/:id', (req, res) => {
    let productId = Number(req.params.id)
    let product = products.find(proObj => proObj.ProductId === productId)

    if (!product) {
        return res.status(404).json({ message: "Product not found" })
    }
    res.status(200).json({ 
        message: "Product found", 
        payload: product 
    })
})

//  POST create product
productApp.post('/products', (req, res) => {
    let newProduct = req.body

    // optional: validate ProductId uniqueness
    if (products.some(p => p.ProductId === newProduct.ProductId)) {
        return res.status(400).json({ message: "ProductId already exists" })
    }

    products.push(newProduct)
    res.status(201).json({ 
        message: "Product created", 
        payload: newProduct 
    })
})

// PUT update product
productApp.put('/products/:id', (req, res) => {
    let productId = Number(req.params.id)
    let modifiedProduct = req.body

    let productIndex = products.findIndex(product => product.ProductId === productId)

    if (productIndex === -1) {
        return res.status(404).json({ message: "Product not found" })
    }

    products[productIndex] = { ...products[productIndex], ...modifiedProduct }
    res.status(200).json({ 
        message: "Product modified", 
        payload: products[productIndex] 
    })
})

// DELETE product
productApp.delete('/products/:id', (req, res) => {
    let productId = Number(req.params.id)
    let productIndex = products.findIndex(productObj => productObj.ProductId === productId)

    if (productIndex === -1) {
        return res.status(404).json({ message: "Product not found" })
    }

    let [deletedProduct] = products.splice(productIndex, 1)
    res.status(200).json({ 
        message: "Product deleted", 
        payload: deletedProduct 
    })
})