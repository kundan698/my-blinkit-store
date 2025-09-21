let express  = require('express')
const { insertDairyCatData } = require('../../../Controller/AdminController/Product2/DairyCategoryController')
const { upload } = require('../../../../Middleware/Uploadsfile')
let DairyCategoryRoute = express.Router()
DairyCategoryRoute.post('/insert',upload('uploads/dairy-cat').single('CategoryImage'),insertDairyCatData)
module.exports={DairyCategoryRoute}