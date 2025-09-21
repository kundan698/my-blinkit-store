'use client'
import React, { useContext, useEffect, useState } from "react";
import Slider from "react-slick";
import { MdOutlineCurrencyRupee } from "react-icons/md";
import axios from "axios";
import { ContextBlinkit } from "../ContextApi";
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Link from "next/link";
export default function DairyCarousel() {
  let {Cart,setCart} = useContext(ContextBlinkit)
  let [getDairy,setDairy] = useState([])
   let [path,setPath] = useState('')
   let [getMessage,setMessage] = useState([])

   let ComeDairyData = ()=>{
     axios.get(`http://localhost:5050/website/dairy/view-product`)
     .then((ress)=>{
       return ress.data
     })
     .then((finalRess)=>{
       if(finalRess.status==1){
         setDairy(finalRess.data)
         setPath(finalRess.path)
         setMessage(finalRess.message)
       }
     })
   }
   useEffect(()=>{
      ComeDairyData()
   },[])
  var settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 6,
    slidesToScroll: 1,
    initialSlide: 0,
    autoplay:true,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 3,
          infinite: true,
          dots: true
        }
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 2,
          initialSlide: 2
        }
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1
        }
      }
    ]
  };
   
  return (
    <div className="slider-container ">
      <Slider {...settings}>
             {getDairy.map((items,index)=>{
               return (
               <div className="" key={index}>
                 <DairyData  items={items} path={path} getMessage={getMessage} key={index}/>
               </div>
               )
             })}
           
      </Slider>
       <ToastContainer />
    </div>
  );
}
 const DairyData = ({items,path,getMessage})=>{
  let {Cart,setCart} = useContext(ContextBlinkit)
  let checkProduct = Cart.filter((v)=>v.id==items._id)
  let [Qty,setQty] = useState(checkProduct.length==0 ? 1 : checkProduct[0].QTY)
  let CartData = ()=>{
     if(checkProduct.length==0){
      let obj ={
        QTY:Qty,
        ProductName:items.ProductName,
        ProductDescription:items.ProductDescription,
        ProductImage:path+items.ProductImage,
        ProductPrice:items.ProductPrice,
        ProductMRP:items.ProductMRP,
        ProductDiscount:items.ProductDiscount,
        ProductQuantity:items.ProductQuantity,
        ProductRatting:items.ProductRatting,
        ProductStock:items.ProductStock,
        id:items._id
       }
       setCart([...Cart,obj])
       toast.success('Product added in Cart')
     }
     
  }
  useEffect(()=>{
     if(checkProduct.length==1){
       if(Qty>=1){
         let filterData = Cart.filter((value)=>{
           if(value.id==items._id){
             value['QTY'] = Qty
           }
           return value
         })
         setCart(filterData)
       }
       else{
         let ProductData = Cart.filter((e)=>e.id!==items._id)
         setCart(ProductData)
         toast.success('Product Removed Successfully ')
       }
     }
  },[Qty])
   return(
    <div className="h-[300px] border mx-4 rounded-lg " id="fonts">
    <div>
      
       <Link href={`/dairy-details/${items._id}`}>
       <img src={path+items.ProductImage} alt="" className="w-[150px] h-[150px] "/>
       </Link>
      
       <div className="flex items-center gap-2 mx-2">
       <img src="https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=90/assets/eta-icons/15-mins.png" alt="" className="w-[10px] h-[10px]"/>
      
       <p className="text-[10px] font-bold">30 MINS</p>
       
       </div>
    </div>
    <div className="mt-2">
       <p className="text-[13px] font-semibold text-black mx-2">{items.ProductDescription}</p>
       <p className="text-[12px] mx-2 mt-2 text-stone-600">{items.ProductQuantity}Kg</p>
       <div className="flex justify-between p-2 mb-4 items-center">
          <div className="flex">
         
          <MdOutlineCurrencyRupee  className="text-[14px] mt-1 font-bold "/>
          <p className="text-[14px] font-bold">{items.ProductPrice}</p>
          </div>
          <div>
           {checkProduct.length==0 ?  
            <button type="button" onClick={CartData} className="adds">Add</button>

           :
         
            <div>
              <input type="number"  className="border w-[100px]" max={5} value={Qty} onChange={(event)=>setQty(event.target.value)}/>
              <p className="text-[10px] text-green-800">{getMessage}</p>
            </div>
         

           }
          </div>
       </div>
    </div>
    </div>
   )
}


