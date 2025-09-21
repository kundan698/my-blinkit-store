const { request, response } = require("express");
const { default: slugify } = require("slugify");
const { TobaccoCatSchema } = require("../../../Modal/Admin/Product3Modal/TobaccoCatModal");


let insertTobaccoCat = async(request,response)=>{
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
    let saveTobacco = new TobaccoCatSchema(Data)
    let saved =await saveTobacco.save()
     let obj ={
         status:1,
         message:'tobacco data insert',
         data:saved
     }
     response.send(obj)
     console.log(obj)
}
let findTobaccoCat = async(request,response)=>{
     let find = await TobaccoCatSchema.find()
     let obj ={
         status:1,
         message:'tobacco cat data found',
         data:find,
         path:`http://localhost:5050/uploads/tobacco-cat/`

     }
     response.send(obj)

}
module.exports={
    insertTobaccoCat,
    findTobaccoCat
}