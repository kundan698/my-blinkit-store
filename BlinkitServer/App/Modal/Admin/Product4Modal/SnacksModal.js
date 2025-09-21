let mongoose = require('mongoose')
let Snacks_Table = new mongoose.Schema({
     CategoryName:{
         type:String
     },
     CategoryDescription:{
         type:String
     },
     CategoryImage:{
         type:String
     },
     slug:{
        type:String  
     },
     CategoryStatus:{
         type:Number
     }
},{
    timestamps:true
})
 let SnacksCategorySchema = mongoose.model('snacks-cat',Snacks_Table)
module.exports={SnacksCategorySchema}