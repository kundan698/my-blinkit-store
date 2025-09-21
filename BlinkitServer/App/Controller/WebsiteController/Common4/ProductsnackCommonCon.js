const { request, response } = require("express");
const { SnacksCategorySchema } = require("../../../Modal/Admin/Product4Modal/SnacksModal");
const { SubSnacksSchema } = require("../../../Modal/Admin/Product4Modal/SnacksSubModal");
const { SnackPRoductSchema } = require("../../../Modal/Admin/Product4Modal/SnackProductModal");

let findProductSnackData = async(request,response)=>{
     let slug = request.params.slug
     let CatData = await SnacksCategorySchema.findOne({slug:slug})
     let catId = CatData._id
     if(CatData){
         let subData = await SubSnacksSchema.find({ParentCategory:catId})
         let ProductData = await SnackPRoductSchema.find({ProductParentCategory:catId})
         let obj ={
             status:1,
             message:'Product Added',
             CatData:CatData,
             subData:subData,
             ProductData:ProductData,
             path:`http://localhost:5050/uploads/snack-product/`
         }
         response.send(obj)
     }
}

let findSnackWeb = async(request,response)=>{
     let ProductItems = await SnackPRoductSchema.find()
     let obj ={
         status:1,
         message:'Product Added succefully',
         data:ProductItems,
         path:`http://localhost:5050/uploads/snack-product/`
     }
     response.send(obj)
}
module.exports={
    findProductSnackData,
    findSnackWeb
}