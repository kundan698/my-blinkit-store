const { request, response } = require("express");
const { SnacksCategorySchema } = require("../../../Modal/Admin/Product4Modal/SnacksModal");
const { SubSnacksSchema } = require("../../../Modal/Admin/Product4Modal/SnacksSubModal");
const { SnackPRoductSchema } = require("../../../Modal/Admin/Product4Modal/SnackProductModal");

let catSnack = async (request,response)=>{
     let findCat = await SnacksCategorySchema.find()
     let obj ={
           status:1,
           message:'snack cat find',
           data:findCat
     }
     response.send(obj)
}
let SnackSubData = async (request,response)=>{
     let id = request.params.id
     let findSub = await SubSnacksSchema.find({ParentCategory:id})
     let obj ={
         status:1,
         message:'data found',
         data:findSub
     }
     response.send(obj)
}

let insertSnackProductData = async(request,response)=>{
     const {
        ProductName,
        ProductDescription,
        ProductShortDescription,
        ProductParentCategory,
        ProductSubCategory,
        ProductPrice,
        ProductMRP,
        ProductQuantity,
        ProductStock,
        ProductDiscount,
        ProductRatting,
        ProductStatus,


     } = request.body
     const Data = {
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
     }
    if(request.files){
        if(request.files.ProductImage){
            Data['ProductImage'] =request.files.ProductImage[0].filename
          }
          if(request.files.ProductGallery){
              let allGallery = request.files.ProductGallery.map((img)=>img.filename)
              Data['ProductGallery'] = allGallery
          }
    }
    let saveItems = new SnackPRoductSchema(Data)
    let findData =await saveItems.save()
    let obj ={
         status:1,
         message:'data saved',
         data:findData
    }
    response.send(obj)
    console.log(obj)
}
module.exports={
    catSnack,
    SnackSubData,
    insertSnackProductData
}