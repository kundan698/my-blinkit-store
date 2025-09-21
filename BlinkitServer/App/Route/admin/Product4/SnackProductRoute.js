let express = require('express')
const { catSnack, SnackSubData, insertSnackProductData } = require('../../../Controller/AdminController/Product4controller/SnackPRoductCont')
const { upload } = require('../../../../Middleware/Uploadsfile')

let snackProductRoute = express.Router()
snackProductRoute.get('/view-cat',catSnack)
snackProductRoute.get('/snack-sub/:id',SnackSubData)
snackProductRoute.post('/insert',upload('uploads/snack-product').fields([
    {
        name:'ProductImage',
        maxCount:1
    },
    {
        name:'ProductGallery',
        maxCount:10
    }
]),insertSnackProductData)
module.exports={snackProductRoute}

/* 
 http://localhost:5050/admin/snacks-product/view-cat
 http://localhost:5050/admin/snacks-product/insert

*/