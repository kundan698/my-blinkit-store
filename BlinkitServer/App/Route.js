let express = require('express')
const { AdminRoute } = require('./Route/AdminRoute')
const { WebsiteRoute } = require('./Route/WebsiteRoute')
let Route = express.Router()
Route.use('/admin',AdminRoute)
Route.use('/website',WebsiteRoute)
module.exports={Route}