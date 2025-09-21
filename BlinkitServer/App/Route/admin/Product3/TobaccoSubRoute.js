let express = require('express')
const { findCatTobacco, getInsertTobacco, deleteData } = require('../../../Controller/AdminController/Product3/TobaccoSubCont')
const { upload } = require('../../../../Middleware/Uploadsfile')
let TobaccoSubRoute = express.Router()
TobaccoSubRoute.get('/view-cat',findCatTobacco)
TobaccoSubRoute.post('/insert',upload('uploads/tobacco-subcat').single('subcatImage'),getInsertTobacco)
TobaccoSubRoute.delete('delete/:id',deleteData)
module.exports={TobaccoSubRoute}

/* 
 http://localhost:5050/admin/tobacco-sub/view-cat
 http://localhost:5050/admin/tobacco-sub/insert
 http://localhost:5050/admin/tobacco-sub/delete/

*/