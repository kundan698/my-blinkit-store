let mongoose = require('mongoose')
let Auth_Table = new mongoose.Schema({
     username:{
         type:String
     },
     password:{
         type:String
     },
     phone:{
         type:Number
     },
     email:{
         type:String
     }
},{
    timestamps:true
})
let AuthenticationSchema = mongoose.model('auth',Auth_Table)
module.exports={AuthenticationSchema}