const { GroceryCatSchema } = require("../../../Modal/Admin/Product1Modal/GroceryCatModal")
const slugify = require('slugify')

let GroceryCatData = async(request,response)=>{
     let Data = {
        CategoryName:request.body.CategoryName,
        CategoryDecription:request.body.CategoryDec,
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
     let SaveModal =new GroceryCatSchema(Data)
     let saveGrocery =await SaveModal.save()
     let obj ={
         status:1,
         message:'grocery data insert',
         data:saveGrocery
     }
     response.send(obj)
     console.log(obj)
}
module.exports={GroceryCatData}