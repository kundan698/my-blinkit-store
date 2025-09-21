let express = require('express')
const { TobaccoCatProduct, TobaccoSubCat, insertTabaccoProduct } = require('../../../Controller/AdminController/Product3/TobaccoProductCont')
const { upload } = require('../../../../Middleware/Uploadsfile')
let TobaccoProductRoute = express.Router()
TobaccoProductRoute.get('/view-cat',TobaccoCatProduct)
TobaccoProductRoute.get('/view-subcat/:id',TobaccoSubCat)
TobaccoProductRoute.post('/insert',upload('uploads/tobacco-product').fields([
    {
        name:'ProductImage',
        maxCount:1
    },
    {
         name:'ProductGallery',
         maxCount:10
    }
]),insertTabaccoProduct)
module.exports={TobaccoProductRoute}