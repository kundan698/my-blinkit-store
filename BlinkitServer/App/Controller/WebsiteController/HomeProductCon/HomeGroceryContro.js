const { GroceryCatSchema } = require("../../../Modal/Admin/Product1Modal/GroceryCatModal")
const { ProductGrocerySchema } = require("../../../Modal/Admin/Product1Modal/GroceryProductModal")
const { SubCategorySchema } = require("../../../Modal/Admin/Product1Modal/SubCatGroceryModal")

let findCatDataGrocery = async(request,response)=>{
     let Groceryfind = await GroceryCatSchema.find()
     let obj ={
         status:1,
         message:'data found',
        data:Groceryfind,
        path:`http://localhost:5050/uploads/grocery-cat/`
     }
     response.send(obj)
}
let FindGroceryProduct = async(request,response)=>{
     let slug = request.params.slug
     let CatData = await GroceryCatSchema.findOne({slug:slug})
     let catId = CatData._id
     if(CatData){
        let subData = await SubCategorySchema.find({ParentCategory:catId})
        let ProductData = await ProductGrocerySchema.find({ProductParentCategory:catId})
        let obj ={
             status:1,
             message:'Added',
             CatData:CatData,
             subData:subData,
             ProductData:ProductData,
             path:`http://localhost:5050/uploads/grocery-product/`
        }
        response.send(obj)
     }
}
module.exports={
    findCatDataGrocery,
    FindGroceryProduct
}