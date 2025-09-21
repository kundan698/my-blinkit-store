let express = require('express')
const { findProductSnackData, findSnackWeb } = require('../../../Controller/WebsiteController/Common4/ProductsnackCommonCon')
let CommonSnackRoute = express.Router()
CommonSnackRoute.get('/view-snack/:slug',findProductSnackData)
CommonSnackRoute.get('/view-snacks',findSnackWeb)
module.exports={CommonSnackRoute}

/* 
  http://localhost:5050/website/snack-product/view-snacks
  
*/