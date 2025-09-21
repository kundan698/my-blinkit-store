'use client'
import axios from "axios";
import Link from "next/link";
import React, { useContext, useEffect, useState } from "react";
import Slider from "react-slick";
import { MdOutlineCurrencyRupee } from "react-icons/md";
import { ContextBlinkit } from "../ContextApi";
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
export default function SnacksCarousel() {
    const { Cart, setCart } = useContext(ContextBlinkit)
    var settings = {
        dots: false,
        infinite: true,
        speed: 500,
        slidesToShow: 6,
        slidesToScroll: 1,
        initialSlide: 0,
        autoplay: true,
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

    let [getSnacks, setSnacks] = useState([])
    let [path, setPath] = useState(``)
    let [getMessage,setMessage] = useState([])
    let SnackProduct = () => {
        axios.get(`http://localhost:5050/website/snack-product/view-snacks`)
            .then((ress) => {
                return ress.data
            })
            .then((finalRess) => {
                if (finalRess.status == 1) {
                    setSnacks(finalRess.data)
                    setPath(finalRess.path)
                    setMessage(finalRess.message)
                }
            })
    }
    useEffect(() => {
        SnackProduct()
    }, [])
    return (
       <>
         <div className="slider-container">
            <Slider {...settings}>
                {getSnacks.map((items, index) => {
                    return (
                        <div key={index}>
                            <SnackData items={items} path={path} key={index} getMessage={getMessage} />
                        </div>
                    )
                })
                }
            </Slider>
            
        </div>
        
       </>
    );
}

const SnackData = ({ items, path,getMessage }) => {
    const { Cart, setCart } = useContext(ContextBlinkit)
    let checkProduct = Cart.filter((ele) => ele.id == items._id)
    let [Qty, setQty] = useState(checkProduct.length == 0 ? 1 : checkProduct[0].QTY)
    let CartData = () => {
        if (checkProduct.length == 0) {
            let obj = {
                QTY: Qty,
                ProductName: items.ProductName,
                ProductDescription: items.ProductDescription,
                ProductImage: path + items.ProductImage,
                ProductPrice: items.ProductPrice,
                ProductMRP: items.ProductMRP,
                ProductDiscount: items.ProductDiscount,
                ProductQuantity: items.ProductQuantity,
                ProductRatting: items.ProductRatting,
                ProductStock: items.ProductStock,
                id: items._id
            }
            setCart([...Cart,obj])
           
        }
    }
    useEffect(()=>{
         if(checkProduct.length==1){
             if(Qty>=1){
                 let filterData = Cart.filter((value)=>{
                     if(value.id==items){
                         value['QTY'] = Qty
                     }
                     return value
                 })
                 setCart(filterData)
             }
             else{
                 let checkData = Cart.filter((e)=>e.id!==items._id)
                 setCart(checkData)
             }
         }
    },[Qty])
    return (
        <div className="h-[300px] border mx-4 rounded-lg " id="fonts">
            <div>

                <Link href={`/snack-details/${items._id}`}>
                    <img src={path + items.ProductImage} alt="" className="w-[150px] h-[150px] " />
                </Link>

                <div className="flex items-center gap-2 mx-2">
                    <img src="https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=90/assets/eta-icons/15-mins.png" alt="" className="w-[10px] h-[10px]" />

                    <p className="text-[10px] font-bold">30 MINS</p>

                </div>
            </div>
            <div className="mt-2">
                <p className="text-[13px] font-semibold text-black mx-2">{items.ProductDescription}</p>
                <p className="text-[12px] mx-2 mt-2 text-stone-600">{items.ProductQuantity}Kg</p>
                <div className="flex justify-between p-2 mb-4 items-center">
                    <div className="flex">

                        <MdOutlineCurrencyRupee className="text-[14px] mt-1 font-bold " />
                        <p className="text-[14px] font-bold">{items.ProductPrice}</p>
                    </div>
                    <div>

                        {checkProduct.length==0 ?  
                        <button onClick={CartData} type="button" className="adds">Add</button>
                          :

                          <>
                           <div>
                           <input type="number"  className="border w-[100px]" max={5} value={Qty} onChange={(event)=>setQty(event.target.value)}/>
                           <p className="text-[10px] text-green-800">{getMessage}</p>
                           </div>
                          </>
                        
                        }

                        


                    </div>
                </div>
            </div>
        </div>
    )
}


