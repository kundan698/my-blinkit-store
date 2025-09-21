let express = require('express')
const { Authentication_User, Verification, userLogin } = require('../../../Controller/WebsiteController/AuthController/AuthenticationCont')
let AuthRoute = express.Router()
AuthRoute.post('/sign-up',Authentication_User)
AuthRoute.post('/verify-otp',Verification)
AuthRoute.post('/login',userLogin)
module.exports={AuthRoute}