let mongoose = require('mongoose')
let Tobacco_subTable = new mongoose.Schema({
     SubCategoryName:{
         type:String
     },
     ParentCategory:{
         type:mongoose.Types.ObjectId,
         ref:'tobacco-cat'
     },
     SubCategoryDescription:{
         type:String
     },
     SubCategoryImage:{
         type:String
     },
     SubCategoryStatus:{
         type:Number
     }
},{
     timestamps:true
})
let TobaccoSubSchema = mongoose.model('subcat-tobacco',Tobacco_subTable)
module.exports={TobaccoSubSchema}