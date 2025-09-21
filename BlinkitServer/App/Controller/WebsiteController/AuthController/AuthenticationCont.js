const { request, response } = require("express");
const { Transporter } = require("../../../../Middleware/NodemailrConfig");
const myMap = new Map()
const bcrypt = require('bcrypt');
const { AuthenticationSchema } = require("../../../Modal/Website/AuthenticationModal");
const saltRounds = 10
const jwt = require('jsonwebtoken')

let Authentication_User = async(request,response)=>{
     const userOtp =String(Math.random()*999999).slice(0,4)
     myMap.set('otp',userOtp)
     let email = request.body.email
     let sendEmail = await Transporter.sendMail({
        from:'for verify otp "<kundankkumar146@gmail.com>"',
        to:email,
        subject:'new user creating',
        text:'user otp',
        html:`<b>your otp</b>${userOtp}`
     })
     response.status(200).json({message:'SignUp successfully',otp:userOtp,email:sendEmail})
     console.log(request.body)
}
let Verification = async(request,response)=>{
    let salt = bcrypt.genSaltSync(saltRounds)
     let otp = request.body.otp
     let MyOtp = myMap.get('otp')
    if(otp==MyOtp){
        let password = request.body.password
        const hash = bcrypt.hashSync(password,salt)
        let Data = {
             username:request.body.username,
             password:hash,
             phone:request.body.phone,
             email:request.body.email
        }
        let saveUSer = new AuthenticationSchema(Data)
        let userSaved = await saveUSer.save()
        let obj = {
             status:1,
             message:'user created successfully',
             data:userSaved
        }
        response.send(obj)
    }
    else{
        if(otp!==MyOtp){
            let obj ={
                 status:0,
                 message:'Oops invalid otp'
            }
            response.send(obj)
        }
        if(MyOtp=='' || MyOtp==null || MyOtp==undefined){
            let obj={
                 status:0,
                 message:'Please enter your otp'
            }
            response.send(obj)
        }
    }
}

let userLogin = async(request,response)=>{
    let {email,password} = request.body
    let findUser = await AuthenticationSchema.findOne({email:email})
    if(findUser){
        const pass = findUser.password
        const checkPassword = bcrypt.compareSync(password,pass)
        if(checkPassword!=='' && checkPassword!==undefined && checkPassword!==null){
          let username = findUser.username
          let phone = findUser.phone
          const token = jwt.sign({userId:findUser._id},process.env.USERPASSKEY)
          let obj ={
             status:1,
             message:'user Created Successfully..',
             username,
             phone,
             token
          }
          response.send(obj)
        }
        else{
                let obj ={
                    status:0,
                    message:'Oops? invalid email or password'
               }
               response.send(obj)
        }
    }
   else{
     let obj ={
          status:0,
          message:'invalid user'
     }
     response.send(obj)
   }

   
}
let viewUser = async(request,response)=>{
     let user = await AuthenticationSchema.find()
}

module.exports={
    Authentication_User,
    Verification,
    userLogin
}