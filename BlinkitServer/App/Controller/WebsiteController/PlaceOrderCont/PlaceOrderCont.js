const { request, response } = require("express");
const jwt = require('jsonwebtoken');
const { PlaceOrderSchema } = require("../../../Modal/Website/PlaceOrderModal");

let PlaceOrderData = async(request,response)=>{
  const {checkDelivery,getUser,Cart,getToken,tAmount} = request.body 
  const decoded = jwt.verify(getToken,process.env.USERPASSKEY)
  const userId = decoded.userId
  let obj ={
    userID:userId,
    productDetails:Cart,
    OrderTotal:tAmount,
    PaymentType:checkDelivery,
    ShippingDetails:getUser
  }
  if(checkDelivery==1){
    obj['OrderStatus'] = 1
    let savePlaceOrder = new PlaceOrderSchema(obj)
    let savedData = await savePlaceOrder.save()
    let details = {
         status:1,
         message:'order placed successfully',
         data:savedData
    }
    response.send(details)
    console.log(details)
    
  }
  else{

  }
  
}
module.exports={
    PlaceOrderData
}