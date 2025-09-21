let express = require('express')
const { findCatDataGrocery, FindGroceryProduct } = require('../../../Controller/WebsiteController/HomeProductCon/HomeGroceryContro')
let HomeGroceryRoute = express.Router()
HomeGroceryRoute.get('/view-category',findCatDataGrocery)
HomeGroceryRoute.get('/view-product/:slug',FindGroceryProduct)
module.exports={HomeGroceryRoute}