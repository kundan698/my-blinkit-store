const nodemailer = require('nodemailer')
const Transporter = nodemailer.createTransport({
    host:'smtp.gmail.com',
    port:465,
    secure:true,
    auth:{
        user:'kundankkumar146@gmail.com',
        pass:'ezlynqxhdeqfsqyc'
    }
})
module.exports={Transporter}