let mongoose = require('mongoose')
const GroceryTable = new mongoose.Schema({
     CategoryName:{
         type:String
     },
     CategoryDecription:{
         type:String
     },
     slug:{
         type:String
     },
     CategoryImage:{
         type:String
     },
     CategoryStatus:{
         type:Number
     }
},{
    timestamps:true
})
let GroceryCatSchema = mongoose.model('grocery-cat',GroceryTable)
module.exports={GroceryCatSchema}