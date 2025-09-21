let mongoose = require('mongoose')
let SnacksSub_Table = new mongoose.Schema({
     SubCategoryName:{
         type:String
     },
     ParentCategory:{
         type:mongoose.Types.ObjectId,
         ref:'snacks-cat'
     },
     SubCategoryDescription:{
         type:String
     },
     SubCategoryImage:{
        type:String
     },
     SubcategoryStatus:{
         type:Number
     }
},{
    timestamps:true
})
let SubSnacksSchema = mongoose.model('snacks-subcat',SnacksSub_Table)
module.exports={
    SubSnacksSchema
}