let express = require('express')
const { insertTobaccoCat, findTobaccoCat } = require('../../../Controller/AdminController/Product3/TobaccoCatCont')
const { upload } = require('../../../../Middleware/Uploadsfile')
let TobaccoCatRoute = express.Router()
TobaccoCatRoute.post('/insert',upload('uploads/tobacco-cat').single('CategoryImage'),insertTobaccoCat)
TobaccoCatRoute.get('/view-cat',findTobaccoCat)
module.exports={TobaccoCatRoute}