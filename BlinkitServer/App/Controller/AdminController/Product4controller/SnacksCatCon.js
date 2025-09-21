const { request, response } = require("express");
const slugify = require('slugify');
const { SnacksCategorySchema } = require("../../../Modal/Admin/Product4Modal/SnacksModal");

let SnacksCat = async(request,response)=>{
    let Data = {
        CategoryName:request.body.CategoryName,
        CategoryDescription:request.body.CategoryDec,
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
    let SaveSnacks = new SnacksCategorySchema(Data)
    let saved = await SaveSnacks.save()
     let obj ={
         status:1,
         message:'snacks data insert',
         data:saved
     }
     response.send(obj)
     console.log(obj)
}
module.exports={
    SnacksCat,
}