let express = require('express')
const { GroceryCatData } = require('../../../Controller/AdminController/Product1/CatGroceryCont')
const { upload } = require('../../../../Middleware/Uploadsfile')
let CatGroceryRoute =express.Router()
CatGroceryRoute.post('/insert-cat',upload('uploads/grocery-cat').single('CategoryImage'),GroceryCatData)
module.exports={CatGroceryRoute}