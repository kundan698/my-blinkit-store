const { request, response } = require("express");
const { DairyCategorySchema } = require("../../../Modal/Admin/Product2Modal/DairyCateModal");
const { DairySubSchema } = require("../../../Modal/Admin/Product2Modal/DairySubModal");
const { DairyProductSchema } = require("../../../Modal/Admin/Product2Modal/DairyProductModal");

let findDairyCatData = async(request,response)=>{
     let  DairyCat = await DairyCategorySchema.find()
     let obj ={
          status:1,
          message:'cat data found',
          data:DairyCat
     }
     response.send(obj)

}
let findSubDairyDatas = async (request,response)=>{
     let {id} = request.params
     let subData = await DairySubSchema.find({ParentCategory:id})
     let obj ={
         status:1,
         message:'sub data found',
         data:subData
     }
     response.send(obj)
}
let insertDairyProduct = async(request,response)=>{
     const {
        ProductName,
        ProductDescription,
        ProductShortDescription,
        ProductParentCategory,
        ProductSubCategory,
        ProductPrice,
        ProductMRP,
        ProductDiscount,
        ProductQuantity,
        ProductRatting,
        ProductStock,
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
        ProductQuantity,
        ProductRatting,
        ProductStock,
        ProductDiscount,
        ProductStatus
     }
     if(request.files){
         if(request.files.ProductImage){
            Data['ProductImage'] = request.files.ProductImage[0].filename
         }
         if(request.files.ProductGallery){
            let AllGallery = request.files.ProductGallery.map((img)=>img.filename)
            Data['ProductGallery']=AllGallery
         }
     }
     let SaveDairyProduct = new DairyProductSchema(Data)
     let Saved = await SaveDairyProduct.save()
    let obj ={
         status:1,
         message:'dairy product insert Successfully',
         data:Saved
    }
    response.send(obj)
    console.log(obj)
}
let findDairyProduct = async(request,response)=>{
     let FindDairy = await DairyProductSchema.find()
     let obj ={
         status:1,
         message:'Product Added Successfully.',
         data:FindDairy
     }
     response.send(obj)
}
module.exports={
    findDairyCatData,
    findSubDairyDatas,
    insertDairyProduct,
    findDairyProduct
}