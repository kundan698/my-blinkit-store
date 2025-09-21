let express = require('express')
const { upload } = require('../../../../Middleware/Uploadsfile')
const { SnacksCat } = require('../../../Controller/AdminController/Product4controller/SnacksCatCon')

let SnacksRoute = express.Router()
SnacksRoute.post('/insert',upload('uploads/snacks-cat').single('CategoryImage'),SnacksCat)
module.exports={SnacksRoute}

/* http://localhost:5050/admin/snacks-cat/insert */