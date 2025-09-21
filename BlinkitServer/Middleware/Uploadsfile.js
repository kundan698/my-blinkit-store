let multer = require('multer')
let path = require('path')
let storage = (foldername)=> multer.diskStorage({
     destination:function(request,file,cb){
         cb(null,foldername)
     },
     filename:function(request,file,cb){
        const existName = path.extname(file.originalname)
        cb(null,Date.now() + existName) 
     }
})
let upload = (foldername)=>multer({storage:storage(foldername)})
module.exports={upload}