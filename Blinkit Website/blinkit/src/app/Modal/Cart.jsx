'use client'
import React, { useContext, useEffect, useState } from 'react'
import { RxCross1 } from "react-icons/rx";
import CartCarousel from '../CarouselFolder/CartCarousel';
import { ContextBlinkit } from '../ContextApi';
import { TiDocumentText } from "react-icons/ti";
import { FaIndianRupeeSign } from "react-icons/fa6";
import { MdDeliveryDining } from "react-icons/md";
import { FaShoppingBag } from "react-icons/fa";
import { MdKeyboardArrowRight } from "react-icons/md";
import LoginModal from './LoginModal';
import Feeding from './Feeding';
export default function CartModal({getCartModal,setCartModal}) {
    const {Cart,getToken} = useContext(ContextBlinkit)
    let [tAmount,setTAmount] = useState(0)
         let ShippingCharge = 25;
         let HandlingCharge = 5
         useEffect(()=>{
           let total = 0
           Cart.filter((ele)=>{
            total+= (ele.ProductPrice*ele.QTY)
            console.log('total amount',total)
           })
           setTAmount(total)
           console.log('total amount',tAmount)
         },[Cart])

         let [getLogin,setLogin] = useState(false)
         let [getFeed,setFeed] = useState(false)
  return (

   <div>
      {getFeed ? <Feeding getFeed={getFeed} setFeed={setFeed}/> : ''}
     {getLogin ? <LoginModal getLogin={getLogin} setLogin={setLogin}/> : ''}
      
    <div> 
       {getToken ? 
        

        <div>
     <div className='bg-[rgba(0,0,0,0.5)] fixed h-full w-full z-20' onClick={()=>setCartModal(!getCartModal)}>

</div>
<div className='bg-white p-4 rounded h-[450px] overflow-y-scroll w-[400px] fixed z-30 top-[80px] right-[1px]'>
<RxCross1 onClick={()=>setCartModal(!getCartModal)} className='text-green-800 absolute right-0 text-[25px] cursor-pointer' title='Remove'/>
<h4 className='text-[18px] font-bold '>My Cart</h4>
  <div className='bg-slate-100 p-2 '>
     
      <div className='flex gap-5 bg-white p-1'>
          <div>
          <img src="https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=180/assets/eta-icons/15-mins-filled.png" alt=""className='w-[50px]'/>
          </div>
          <div>
          <h4 className='font-bold'>Delivery in 6 Minutes</h4>
          <p className='text-stone-500 text-[14px]'>shipment of {Cart.length} items</p>
          </div>
      </div>
      <div className='bg-white p-2'>
        <CartCarousel/>
      </div>
      <div className='bg-white  mt-3 p-4'>
       <h5 className='font-bold '>Bill Details</h5>
       <div className='flex justify-between '>
         <div className='flex gap-2 items-center'>
            <TiDocumentText className='font-bold'/>
            <p>items total</p>
         </div>
         <div className='flex items-center'>
             <FaIndianRupeeSign  className="text-[12px] text-neutral-600"/>
            <h5 className='text-neutral-500 text-[14px]'>{tAmount}</h5>
         </div>

         

         

       </div>

       <div className='flex justify-between'>
         <div className='flex gap-2 items-center'>
         <MdDeliveryDining 
         className='font-bold'/>
            <p>Shipping Charge</p>
         </div>
         <div className='flex items-center'>
             <FaIndianRupeeSign  className="text-[12px] text-neutral-600"/>
            <h5 className='text-neutral-500 text-[14px]'>{ShippingCharge}</h5>
         </div>

       </div>

       <div className='flex justify-between bbr1 '>
         <div className='flex gap-2 items-center'>
         <FaShoppingBag 

         className='font-bold'/>
            <p>Handling Charge</p>
         </div>
         <div className='flex items-center'>
             <FaIndianRupeeSign  className="text-[12px] text-neutral-600"/>
            <h5 className='text-neutral-500 text-[14px]'>{HandlingCharge}</h5>
         </div>

       </div>
       <div className='flex justify-between'>
          <div>
             <h5 className='font-bold'>Grand Tatal</h5>
          </div>
          <div className='flex items-center'>
             <FaIndianRupeeSign  className="text-[12px] text-neutral-600"/>
            <h5 className='text-neutral-500 text-[14px]'>{tAmount+ShippingCharge+HandlingCharge}</h5>
         </div>
       </div>
      </div>

       <div className='bg-white p-2 rounded mt-2 flex justify-between '>
         <div className='flex gap-2 cursor-pointer' onClick={()=>setFeed(!getFeed)}>
            <div>
            <img src="https://cdn.grofers.com/assets/ui/icons/feeding_india_icon_v6.png" alt=""className='h-[50px] w-[80px]' />
            </div>
             <div id='sim'>
               <h4 className='text-black font-bold text-[14px]'>Feeding India donation</h4>
               <p className='text-[14px] text-zinc-500'>Working towards a malnutrition free India. Feeding India...read more</p>
             </div>
         </div>
         <div className='flex items-center cursor-pointer'>
         <FaIndianRupeeSign  className="text-[12px] text-black"/>
         <p>1</p>
         <input type="checkbox" className='ttx'/>
         </div>
       </div>

       <div className='bg-white p-2 rounded mt-2'>
         <div id='sim'>
            <h4 className='font-bold text-[18px] p-2'>Tip your delivery partner</h4>
            <p className='text-neutral-500 text-[12px] p-2'>Your kindness means a lot! 100% of your tip will go directly to your delivery partner.</p>
         </div>
          <div className='bg-white p-2 mt-2'>
              <div className='flex justify-between items-center gap-2'>
                 <div className='border rounded-xl p-2 flex gap-1 items-center'>
                    <img src="https://b.zmtcdn.com/data/o2_assets/2ef961c631b0b3ec214689aca4e95efd1633353812.png?output-format=webp" alt="" className='w-[20px] h-[20px]'/>
                    <FaIndianRupeeSign  className="text-[12px] text-black"/>
                    <h5 >20</h5>
                 </div>

                 <div>
                 <div className='border rounded-xl p-2 flex gap-1 items-center'>
                    <img src="https://b.zmtcdn.com/data/o2_assets/047a7d05ee3bbad4db7e962c25d759cd1633508344.png?output-format=webp" alt="" className='w-[20px] h-[20px]'/>
                    <FaIndianRupeeSign  className="text-[12px] text-black"/>
                    <div>
                    <h5 >30</h5>
                   
                    </div>
                 </div>
                 
                 </div>

                 <div>
                 <div className='border rounded-xl p-2 flex gap-1 items-center'>
                    <img src="https://b.zmtcdn.com/data/o2_assets/3eff26c9392c33254d314ce8758ffae51633353789.png?output-format=webp" alt="" className='w-[20px] h-[20px]'/>
                    <FaIndianRupeeSign  className="text-[12px] text-black"/>
                    <div>
                    <h5 >50</h5>
                   
                    </div>
                 </div>
                 
                 </div>

                 <div>
                 <div className='border rounded-xl p-2 flex gap-1 items-center'>
                    <img src="https://b.zmtcdn.com/data/o2_assets/03d81bf421d41531bc222d12ff3ea52f1633353842.png?output-format=webp" alt="" className='w-[20px] h-[20px]'/>
                    
                    <div>
                    <h5 className='text-[12px] text-stone-500'>Custom</h5>
                   
                    </div>
                 </div>
                 
                 </div>
              </div>
          </div>
       </div>

      <div className='bg-white p-2 mt-2'>
           <h5 className='font-bold'>Cancellation Policy</h5>
            <p className='text-[14px] text-neutral-600 lines'>Orders cannot be cancelled once packed for delivery. In case of unexpected delays, a refund will be provided, if applicable.</p>
      </div>

      <div className='bg-white p-4  mt-1 rounded-xl w-[405px] fixed right-[5px] bottom-0'>
     <div onClick={()=>setLogin(!getLogin)} className='bg-[#0C831F] p-2 rounded-lg flex justify-between cursor-pointer'>
     <div className=''>
             <div className='flex items-center'>
             <FaIndianRupeeSign  className="text-[14px] text-white"/>
             <h5 className='text-white text-[18px]'>{tAmount+ShippingCharge+HandlingCharge}</h5>
             </div>
             <h5 className='text-white mx-1'>Total</h5>
         </div>
         <div className='flex text-white items-center text-[18px] font-bold'>
            <h5 >Login to Proceed</h5>
            <MdKeyboardArrowRight />

         </div>
     </div>
  </div>
  </div>
  
</div>
     </div>


       :
       <div>
       <div className='bg-[rgba(0,0,0,0.5)] fixed h-full w-full z-20' onClick={()=>setCartModal(!getCartModal)}>
  
  </div>
  <div className='bg-white p-4 rounded h-[450px] overflow-y-scroll w-[400px] fixed z-30 top-[80px] right-[1px]'>
  <RxCross1 onClick={()=>setCartModal(!getCartModal)} className='text-green-800 absolute right-0 text-[25px] cursor-pointer' title='Remove'/>
  <h4 className='text-[18px] font-bold '>My Cart</h4>
    <div className='bg-slate-100 p-2 '>
       
        <div className='flex gap-5 bg-white p-1'>
            <div>
            <img src="https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=180/assets/eta-icons/15-mins-filled.png" alt=""className='w-[50px]'/>
            </div>
            <div>
            <h4 className='font-bold'>Delivery in 6 Minutes</h4>
            <p className='text-stone-500 text-[14px]'>shipment of {Cart.length} items</p>
            </div>
        </div>
        <div className='bg-white p-2'>
          <CartCarousel/>
        </div>
        <div className='bg-white  mt-3 p-4'>
         <h5 className='font-bold '>Bill Details</h5>
         <div className='flex justify-between '>
           <div className='flex gap-2 items-center'>
              <TiDocumentText className='font-bold'/>
              <p>items total</p>
           </div>
           <div className='flex items-center'>
               <FaIndianRupeeSign  className="text-[12px] text-neutral-600"/>
              <h5 className='text-neutral-500 text-[14px]'>{tAmount}</h5>
           </div>
  
           
  
           
  
         </div>
  
         <div className='flex justify-between'>
           <div className='flex gap-2 items-center'>
           <MdDeliveryDining 
           className='font-bold'/>
              <p>Shipping Charge</p>
           </div>
           <div className='flex items-center'>
               <FaIndianRupeeSign  className="text-[12px] text-neutral-600"/>
              <h5 className='text-neutral-500 text-[14px]'>{ShippingCharge}</h5>
           </div>
  
         </div>
  
         <div className='flex justify-between bbr1 '>
           <div className='flex gap-2 items-center'>
           <FaShoppingBag 
  
           className='font-bold'/>
              <p>Handling Charge</p>
           </div>
           <div className='flex items-center'>
               <FaIndianRupeeSign  className="text-[12px] text-neutral-600"/>
              <h5 className='text-neutral-500 text-[14px]'>{HandlingCharge}</h5>
           </div>
  
         </div>
         <div className='flex justify-between'>
            <div>
               <h5 className='font-bold'>Grand Tatal</h5>
            </div>
            <div className='flex items-center'>
               <FaIndianRupeeSign  className="text-[12px] text-neutral-600"/>
              <h5 className='text-neutral-500 text-[14px]'>{tAmount+ShippingCharge+HandlingCharge}</h5>
           </div>
         </div>
        </div>
  
        <div className='bg-white p-2 mt-2'>
             <h5 className='font-bold'>Cancellation Policy</h5>
              <p className='text-[14px] text-neutral-600 lines'>Orders cannot be cancelled once packed for delivery. In case of unexpected delays, a refund will be provided, if applicable.</p>
        </div>
  
        <div className='bg-white p-4  mt-1 rounded-xl w-[405px] fixed right-[5px] bottom-0'>
       <div onClick={()=>setLogin(!getLogin)} className='bg-[#0C831F] p-2 rounded-lg flex justify-between cursor-pointer'>
       <div className=''>
               <div className='flex items-center'>
               <FaIndianRupeeSign  className="text-[14px] text-white"/>
               <h5 className='text-white text-[18px]'>{tAmount+ShippingCharge+HandlingCharge}</h5>
               </div>
               <h5 className='text-white mx-1'>Total</h5>
           </div>
           <div className='flex text-white items-center text-[18px] font-bold'>
              <h5 >Login to Proceed</h5>
              <MdKeyboardArrowRight />
  
           </div>
       </div>
    </div>
    </div>
    
  </div>
       </div>
       }
    
        

          
        
    </div>

   </div>
    
  )
}
