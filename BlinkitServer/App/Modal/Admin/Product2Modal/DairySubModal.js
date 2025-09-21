let mongoose = require('mongoose')
let DairySub_Table = new mongoose.Schema({
    SubCategoryName:{
         type:String
    },
    ParentCategory:{
         type:mongoose.Types.ObjectId,
         ref:'dairy-cat'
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
let DairySubSchema = mongoose.model('dairy-sub',DairySub_Table)
module.exports={DairySubSchema}