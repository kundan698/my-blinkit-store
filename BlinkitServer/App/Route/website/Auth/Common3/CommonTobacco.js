let express = require('express')
const { TobaccoProduct, findProductTobacco } = require('../../../../Controller/WebsiteController/CommonTobacco/TobaccoCont')
let CommonTobaccoRoute = express.Router()
CommonTobaccoRoute.get('/view-product/:slug',TobaccoProduct)
CommonTobaccoRoute.get('/view-tobacco',findProductTobacco)
module.exports={CommonTobaccoRoute}