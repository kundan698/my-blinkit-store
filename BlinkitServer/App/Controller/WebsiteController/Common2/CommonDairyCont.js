const { request, response } = require("express");
const { DairyCategorySchema } = require("../../../Modal/Admin/Product2Modal/DairyCateModal");
const { DairySubSchema } = require("../../../Modal/Admin/Product2Modal/DairySubModal");
const { DairyProductSchema } = require("../../../Modal/Admin/Product2Modal/DairyProductModal");


const ProductDairyItems = async(request,response)=>{
  let  {slug} = request.params
     let DairyCat = await DairyCategorySchema.findOne({slug:slug})
     let catId = DairyCat._id
     if(DairyCat){
         let subDairyData = await DairySubSchema.find({ParentCategory:catId})
         let ProductDairy = await DairyProductSchema.find({ProductParentCategory:catId})
         let obj ={
              status:1,
              message:'product Added successfully ',
              DairyCat:DairyCat,
              subDairyData:subDairyData,
              ProductDairy:ProductDairy,
              path:`http://localhost:5050/uploads/dairy-product/`
         }
         response.send(obj)
     }
}
 let findProducts = async(request,response)=>{
     let getData = await DairyProductSchema.find()
     let obj ={
         status:1,
         message:'product Added',
         data:getData,
         path:`http://localhost:5050/uploads/dairy-product/`
     }
     response.send(obj)
 }
module.exports={
    ProductDairyItems,
    findProducts
}