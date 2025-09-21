let mongoose = require('mongoose')
let DairyCat_Table = new mongoose.Schema({
     CategoryName:{
         type:String
     },
     CategoryDscription:{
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
let DairyCategorySchema = mongoose.model('dairy-cat',DairyCat_Table)
module.exports={DairyCategorySchema}