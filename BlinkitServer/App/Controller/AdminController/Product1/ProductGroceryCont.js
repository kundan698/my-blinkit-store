const { response } = require("express")
const { GroceryCatSchema } = require("../../../Modal/Admin/Product1Modal/GroceryCatModal")
const { SubCategorySchema } = require("../../../Modal/Admin/Product1Modal/SubCatGroceryModal")
const { ProductGrocerySchema } = require("../../../Modal/Admin/Product1Modal/GroceryProductModal")

let findCatGroceryData = async (request,response)=>{
     let CatFound = await GroceryCatSchema.find()
     let obj ={
         status:1,
         message:'product insert',
         data:CatFound
     }
     response.send(obj)
}
let findSubCategoryGrocery = async (request,response)=>{
     let id = request.params.id
     let subData = await SubCategorySchema.find({ParentCategory:id})
     let obj ={
         status:1,
         message:'sub data found',
         data:subData
     }
     response.send(obj)
}
let insertGroceryProduct = async(request,response)=>{
    const {
        ProductName,
        ProductDescription,
        ProductShortDescription,
        ProductParentCategory,
        ProductSubCategory,
        ProductPrice,
        ProductMRP,
        ProductQuantity,
        ProductRatting,
        ProductStock,
        ProductDiscount,
        ProductStatus
    } = request.body
    const Data ={
        ProductName,
        ProductDescription,
        ProductShortDescription ,
        ProductParentCategory,
        ProductSubCategory,
        ProductPrice,
        ProductMRP,
        ProductDiscount,
        ProductStock,
        ProductRatting,
        ProductQuantity,
        ProductStatus
    }
    if(request.files){
         if(request.files.ProductImage){
             Data['ProductImage'] = request.files.ProductImage[0].filename
         }
         if(request.files.ProductGallery){
            const allGallery = request.files.ProductGallery.map((img)=>img.filename)
            Data['ProductGallery'] = allGallery
         }
    }
    let saveProduct = new ProductGrocerySchema(Data)
    let finalSaved = await saveProduct.save()
    let obj = {
          status:1,
          message:'product data saved',
          data:finalSaved
    }
    response.send(obj)
    console.log(obj)
}
module.exports={
    findCatGroceryData,
    findSubCategoryGrocery ,
    insertGroceryProduct
}