let express = require('express')
const { findCatData, insertSubData } = require('../../../Controller/AdminController/Product1/SubCatContGrocery')
const { upload } = require('../../../../Middleware/Uploadsfile')
let SubCatRoute = express.Router()
SubCatRoute.get('/view',findCatData)
SubCatRoute.post('/insert-subcat',upload('uploads/subcat-grocery').single('subcatImage'),insertSubData)
module.exports={SubCatRoute}