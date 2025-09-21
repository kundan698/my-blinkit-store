let express = require('express')
const { findCatGroceryData, findSubCategoryGrocery, insertGroceryProduct } = require('../../../Controller/AdminController/Product1/ProductGroceryCont')
const { upload } = require('../../../../Middleware/Uploadsfile')
let GroceryProductRoute = express.Router()
GroceryProductRoute.get('/view-category',findCatGroceryData)
GroceryProductRoute.get('/view-subcategory/:id',findSubCategoryGrocery)
GroceryProductRoute.post('/insert',upload('uploads/grocery-product').fields([
    {
        name:'ProductImage',
        maxCount:1
    },
    {
         name:'ProductGallery',
        maxCount:10 
    }
]),insertGroceryProduct)
module.exports={GroceryProductRoute}