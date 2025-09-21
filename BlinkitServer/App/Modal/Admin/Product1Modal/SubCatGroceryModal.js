let mongoose = require('mongoose')
let SubCatGroceryTable =  new mongoose.Schema({
    SubCategoryName:{
         type:String
    },
    ParentCategory:{
         type:mongoose.Types.ObjectId,
         ref:'grocery-cat'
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
let SubCategorySchema = mongoose.model('sub-grocery',SubCatGroceryTable)
module.exports={SubCategorySchema}