let express = require('express')
const { findProducts, ProductDairyItems } = require('../../../Controller/WebsiteController/Common2/CommonDairyCont')
let CommonDairyRoute = express.Router()
CommonDairyRoute.get('/view-dairy/:slug',ProductDairyItems)
CommonDairyRoute.get('/view-product',findProducts)
module.exports={CommonDairyRoute}