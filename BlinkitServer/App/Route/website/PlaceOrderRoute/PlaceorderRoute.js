let express = require('express')
const { PlaceOrderData } = require('../../../Controller/WebsiteController/PlaceOrderCont/PlaceOrderCont')
let PlaceOrderRoute = express.Router()
PlaceOrderRoute.post('/insert',PlaceOrderData)
module.exports={PlaceOrderRoute}