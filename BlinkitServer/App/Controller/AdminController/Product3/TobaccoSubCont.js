const { request, response } = require("express");
const { TobaccoCatSchema } = require("../../../Modal/Admin/Product3Modal/TobaccoCatModal");
const { TobaccoSubSchema } = require("../../../Modal/Admin/Product3Modal/TobaccosubModal");
const fs = require('fs')

let findCatTobacco = async(request,response)=>{
     let Cat_Tobacco = await TobaccoCatSchema.find({CategoryStatus:1})
     let obj ={
          status:1,
          message:'data found',
          data:Cat_Tobacco
     }
     response.send(obj)
}
let getInsertTobacco = async(request,response)=>{
    const Data = {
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
    let saveSub = new TobaccoSubSchema(Data)
    let Saved =await saveSub.save()
     let obj ={
          status:1,
          message:'sub data insert',
          data:Saved
     }
     response.send(obj)
     console.log(obj)
}
let deleteData = async(request,response)=>{
     let {id} = request.params.id
     let delData = await TobaccoSubSchema.findById(id)
     let imagePath = 'uploads/tobacco-subcat/'+delData.SubCategoryImage
     if(fs.existsSync(imagePath)){
        fs.unlinkSync(imagePath)
     }
     let delSubCat = await TobaccoCatSchema.deleteOne({_id:id})
     let obj ={
         status:1,
         message:'data deleted',
         data:delSubCat
     }
     response.send(obj)
}
module.exports={
    findCatTobacco,
    getInsertTobacco,
    deleteData
}