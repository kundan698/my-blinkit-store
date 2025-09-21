let mongoose = require('mongoose')
let PlaceOrderTable = new mongoose.Schema({
     userID:{
        type:mongoose.Types.ObjectId,
        ref:'auth'
     },
     productDetails:{
        type:Array,
        required:true
     },
     OrderTotal:{
        type:Number,
        required:true
     },
     RazorPayOrderID:{
        type:String,
        default:null
     },
     RazorPaymentID:{
        type:String,
        default:null,

     },
     PaymentType:{
        type:String,
        enum:[1,2]
     },
     PaymentStatus:{
        type:Number,
        enum:[0,1,2],
        default:0
     },
     OrderStatus:{
        type:Number,
        enum:[0,1,2,3],
        default:1
     },
     ShippingDetails:{
        type:Object,
        required:true
     }
},{
    timestamps:true
})
const PlaceOrderSchema = mongoose.model('placeorder',PlaceOrderTable)
module.exports={PlaceOrderSchema}