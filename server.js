//Create HTTP server

//import express module
import express from 'express'
import { userApp } from './APIs/UserAPI.js'
import { productApp } from './APIs/ProductAPI.js'
//create server
const app = express()

//assign port
app.listen(3000, () => console.log("HTTP server is listening on port 3000"))

//bpdy parsing middleware
app.use(express.json())

//forward req to userApp when path starts with '/user-api'
app.use('/user-api', userApp)

//forward req to productApp when path starts with '/user-api'
app.use('/product-api', productApp)