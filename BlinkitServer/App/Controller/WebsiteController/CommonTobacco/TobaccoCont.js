const { request, response } = require("express");
const { TobaccoCatSchema } = require("../../../Modal/Admin/Product3Modal/TobaccoCatModal");
const { TobaccoSubSchema } = require("../../../Modal/Admin/Product3Modal/TobaccosubModal");
const { TobaccoProductSchema } = require("../../../Modal/Admin/Product3Modal/TobaccoProductModal");

let TobaccoProduct = async(request,response)=>{
    let slug = request.params.slug
     let CatData = await TobaccoCatSchema.findOne({slug:slug})
     let catId = CatData._id
     if(CatData){
         let SubData = await TobaccoSubSchema.find({ParentCategory:catId})
         let ProductData = await TobaccoProductSchema.find({ProductParentCategory:catId})
         let obj ={
              status:1,
              message:'Product added successfully',
              CatData:CatData,
              SubData:SubData,
              ProductData:ProductData,
              path:`http://localhost:5050/uploads/tobacco-product/`
         }
         response.send(obj)
     }
}

let findProductTobacco = async(request,response)=>{
     let pData =await TobaccoProductSchema.find().populate('ProductParentCategory').populate('ProductSubCategory')
     let obj ={
         status:1,
         message:'Product added success',
         data:pData,
         path:`http://localhost:5050/uploads/tobacco-product/`

     }
     response.send(obj)
}

module.exports={
    TobaccoProduct,
    findProductTobacco
    
}