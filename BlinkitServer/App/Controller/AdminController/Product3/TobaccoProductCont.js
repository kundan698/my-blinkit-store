const { request, response } = require("express");
const { TobaccoCatSchema } = require("../../../Modal/Admin/Product3Modal/TobaccoCatModal");
const { TobaccoSubSchema } = require("../../../Modal/Admin/Product3Modal/TobaccosubModal");
const { TobaccoProductSchema } = require("../../../Modal/Admin/Product3Modal/TobaccoProductModal");

let TobaccoCatProduct = async(request,response)=>{
     let CatProduct = await TobaccoCatSchema.find()
     let obj ={
          status:1,
          message:'cat data found',
          data:CatProduct
     }
     response.send(obj)
}
 let TobaccoSubCat = async(request,response)=>{
     let id = request.params.id
     let SubProduct = await TobaccoSubSchema.find({ParentCategory:id})
     let obj ={
         status:1,
         message:'data found',
         data:SubProduct
     }
     response.send(obj)
 }
 let insertTabaccoProduct = async(request,response)=>{
     const {
        ProductName,
        ProductDescription,
        ProductShortDescription,
        ProductParentCategory,
        ProductSubCategory,
        ProductPrice,
        ProductMRP,
        ProductQuantity,
        ProductRatting,
        ProductStock,
        ProductDiscount,
        ProductStatus
     } = request.body

     const Data = {
        ProductName,
        ProductDescription,
        ProductShortDescription,
        ProductParentCategory,
        ProductSubCategory,
        ProductPrice,
        ProductMRP,
        ProductStock,
        ProductQuantity,
        ProductDiscount,
        ProductRatting,
        ProductStatus

     }
     if(request.files){
         if(request.files.ProductImage){
             Data['ProductImage'] = request.files.ProductImage[0].filename
         }
         if(request.files.ProductGallery){
            let allGallery = request.files.ProductGallery.map((img)=>img.filename)
            Data['ProductGallery'] = allGallery
         }
     }
     let saveData = new TobaccoProductSchema(Data)
     let TobaccoSaved = await saveData.save()

     let obj ={
         status:1,
         message:'insert tobacco Product data',
         data:TobaccoSaved
     }
     response.send(obj)
     console.log(obj)
 }
module.exports={
    TobaccoCatProduct,
    TobaccoSubCat,
    insertTabaccoProduct
}