const { request, response } = require("express");
const { DairyCategorySchema } = require("../../../Modal/Admin/Product2Modal/DairyCateModal");
const { DairySubSchema } = require("../../../Modal/Admin/Product2Modal/DairySubModal");
const fs = require('fs')

let findDairyData = async(request,response)=>{
     let DairyCat = await DairyCategorySchema.find()
     let obj ={
         status:1,
         message:'cat data found',
         data:DairyCat
     }
     response.send(obj)

}
let insertSubDataDairy = async(request,response)=>{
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
    let SavedSub = new DairySubSchema(Data)
    let Saved = await SavedSub.save()
     let obj ={
          status:1,
          message:'sub data insert',
          data:Saved
     }
     response.send(obj)
}
let findSubDataDairy = async(request,response)=>{
     let findSub = await DairySubSchema.find().populate('ParentCategory')
     let obj = {
         status:1,
         message:'data found',
         data:findSub
     }
     response.send(obj)
}
let deleSubDairyData = async(request,response)=>{
     let id = request.params.id
     let findData = await DairySubSchema.findById(id)
     let imagePath = 'uploads/dairy-subcat'+findData.SubCategoryImage
     if(fs.existsSync(imagePath)){
        fs.unlinkSync(imagePath)
     }
     let delDataDairy = await DairySubSchema.deleteOne({_id:id})
     let obj ={
         status:1,
         message:'sub dairy data deleted',
         data:delDataDairy
     }
     response.send(obj)
     
}
let updateSubDairyData = async(request,response)=>{
     let id = request.params.id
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
    let SubUpdated = await DairySubSchema.updateOne({_id:id},{$set:Data})
    let obj ={
          status:1,
          msssage:'data updated',
          data:SubUpdated
    }
    response.send(obj) 

}
module.exports={
    findDairyData,
    insertSubDataDairy,
    findSubDataDairy,
    deleSubDairyData,
    updateSubDairyData
}