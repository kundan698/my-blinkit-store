let express = require('express')
const { findDairyData, insertSubDataDairy, findSubDataDairy, deleSubDairyData, updateSubDairyData } = require('../../../Controller/AdminController/Product2/DairySubCont')
const { upload } = require('../../../../Middleware/Uploadsfile')
let DairySubToute = express.Router()
DairySubToute.get('/view',findDairyData)
DairySubToute.post('/insert',upload('uploads/dairy-subcat').single('subcatImage'),insertSubDataDairy)
DairySubToute.get('/view-sub',findSubDataDairy)
DairySubToute.delete('/delete/:id',deleSubDairyData)
DairySubToute.put('/update/:id',upload('uploads/dairy-subcat').single('subcatImage'),updateSubDairyData)
module.exports={DairySubToute}
/* 
 http://localhost:5050/admin/dairy-subcat/view-sub
 http://localhost:5050/admin/dairy-subcat/view
 http://localhost:5050/admin/dairy-subcat/insert
 http://localhost:5050/admin/dairy-subcat/delete/id/
 http://localhost:5050/admin/dairy-subcat/update/id/
*/