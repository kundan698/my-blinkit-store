const { response } = require("express");
const slugify = require('slugify')

const { DairyCategorySchema } = require("../../../Modal/Admin/Product2Modal/DairyCateModal");

let insertDairyCatData = async(request,response)=>{
    let Data = {
        CategoryName:request.body.CategoryName,
        CategoryDscription:request.body.CategoryDec,
        CategoryStatus:request.body.categoryStatus,
        slug:slugify(request.body.CategoryName,{
            replacement: '-',  // replace spaces with replacement character, defaults to `-`
             remove: undefined, // remove characters that match regex, defaults to `undefined`
            lower: true,      // convert to lower case, defaults to `false`
           strict: false,     // strip special characters except replacement, defaults to `false`
           locale: 'vi',      // language code of the locale to use
           trim: true 
        })
    }
    if(request.file!==undefined){
         if(request.file.filename!==''){
            Data['CategoryImage'] = request.file.filename
         }
    }
    let saveDairy = new DairyCategorySchema(Data)
    let DairyDataSaved = await saveDairy.save()
     let obj ={
         status:1,
         message:'dairy data insert',
         data:DairyDataSaved
     }
     response.send(obj)
     console.log(obj)
     console.log(request.body)
}
module.exports={insertDairyCatData}