const { request, response } = require("express");
const { SnacksCategorySchema } = require("../../../Modal/Admin/Product4Modal/SnacksModal");
const { SubSnacksSchema } = require("../../../Modal/Admin/Product4Modal/SnacksSubModal");

let findCatsnacks = async(request,response)=>{
     let findData = await SnacksCategorySchema.find()
     let obj ={
         status:1,
         message:'data found',
         data:findData
     }
     response.send(obj)
}

let insertSubSnacks = async(request,response)=>{
    let Data = {
        SubCategoryName:request.body.subcategory,
        ParentCategory:request.body.parentCategory,
        SubCategoryDescription:request.body.dec,
        SubcategoryStatus:request.body.subStatus
    }
    if(request.file!==undefined){
         if(request.file.filename!==''){
             Data['SubCategoryImage'] = request.file.filename
         }
    }
    let SaveData = new SubSnacksSchema(Data)
    let saved = await SaveData.save()
     let obj ={
         status:1,
         message:'subsnacks data added',
         data:saved
     }
     response.send(obj)
     console.log(obj)
}
module.exports={
    findCatsnacks,
    insertSubSnacks
}