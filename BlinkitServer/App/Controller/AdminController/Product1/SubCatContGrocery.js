const { response } = require("express")
const { GroceryCatSchema } = require("../../../Modal/Admin/Product1Modal/GroceryCatModal")
const { SubCategorySchema } = require("../../../Modal/Admin/Product1Modal/SubCatGroceryModal")


let findCatData = async(request,response)=>{
     let CatGrocery = await GroceryCatSchema.find()
     let obj ={
         status:1,
         message:'data found',
         data:CatGrocery
     }
     response.send(obj)
}
let insertSubData = async(request,response)=>{
     let Data = {
        SubCategoryName:request.body.subcategory,
        ParentCategory:request.body.parentCategory,
        SubCategoryDescription:request.body.dec,
        SubCategoryStatus:request.body.subStatus
     }
     if(request.file!==undefined){
         if(request.file.filename!==''){
             Data['SubCategoryImage'] = request.file.filename
         }
     }
     let saveSubData = new SubCategorySchema(Data)
     let saved = await saveSubData.save()
     let obj ={
          status:1,
          message:'data insert',
          data:saved
     }
     response.send(obj)
     console.log(obj)
}
module.exports={
    findCatData,
    insertSubData
}