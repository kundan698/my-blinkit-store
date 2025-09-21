let express = require('express')
const { findCatsnacks, insertSubSnacks } = require('../../../Controller/AdminController/Product4controller/SnacksSubCont')
const { upload } = require('../../../../Middleware/Uploadsfile')
let SnacksSubCatRoute = express.Router()
SnacksSubCatRoute.get('/snacks-cat',findCatsnacks)
SnacksSubCatRoute.post('/insert',upload('uploads/sub-snacks').single('subcatImage'),insertSubSnacks)
module.exports={SnacksSubCatRoute}

/* http://localhost:5050/admin/snacks-subcat/snacks-cat
// http://localhost:5050/admin/snacks-subcat/insert
// 
//  */