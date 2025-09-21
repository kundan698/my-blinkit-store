let mongoose = require('mongoose')
let TobaccoCat_Table = new mongoose.Schema({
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
let TobaccoCatSchema = mongoose.model('tobacco-cat',TobaccoCat_Table)
module.exports={TobaccoCatSchema}