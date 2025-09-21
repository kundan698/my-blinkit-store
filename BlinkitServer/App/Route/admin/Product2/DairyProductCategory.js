let express = require('express')
const { findDairyCatData, findSubDairyDatas, insertDairyProduct, findDairyProduct } = require('../../../Controller/AdminController/Product2/ProductDairyCont')
const { upload } = require('../../../../Middleware/Uploadsfile')

let DairyProductData = express.Router()
DairyProductData.get('/view-cat-dairy',findDairyCatData)
DairyProductData.get('/view-subcat-data/:id',findSubDairyDatas)
DairyProductData.post('/insert-dairy',upload('uploads/dairy-product').fields([
    {
        name:'ProductImage',
        maxCount:1
    },
    {
        name:'ProductGallery',
        maxCount:10
    }
]),insertDairyProduct)
DairyProductData.get('/view-product',findDairyProduct)
module.exports={DairyProductData}

/* 
 http://localhost:5050/admin/dairy-product/view-cat-dairy
 http://localhost:5050/admin/dairy-product-data/view-subcat-data/

*/