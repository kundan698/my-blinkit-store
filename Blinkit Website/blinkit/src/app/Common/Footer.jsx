import React from 'react'
import { FaFacebookF } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaLinkedinIn } from "react-icons/fa6";
import { FaYoutube } from "react-icons/fa";






export default function Footer() {
    return (
        <div className='bg-stone-100 font-fonts '>
            <div className='max-w-[1170px] mx-auto grid grid-cols-[40%_auto] mt-[5%] mb-5'>
                <div className='flex justify-between'>
                    <div className='ttxc'>
                        <h5 className='font-bold'>Usefull Links</h5>
                        <p>About</p>
                        <p>Career</p>
                        <p>Blog</p>
                        <p>Press</p>
                        <p>Lead</p>
                        <p>Value</p>
                    </div>
                    <div>
                        <p>Privacy</p>
                        <p>Terms</p>
                        <p>FAQs</p>
                        <p>Security</p>
                        <p>Mobile</p>
                        <p>Contact</p>
                    </div>
                    <div>
                        <p>Partner</p>
                        <p>Franchies</p>
                        <p>Seller</p>
                        <p>Warehouse</p>
                        <p>Deliver</p>
                        <p>Resources</p>
                    </div>
                    <div>

                    </div>
                </div>
                <div className='grid grid-cols-3'>
                    <div>
                        <h5 className='font-bold text-[18px]'>Categories <span className='text-green-500'>see all</span></h5>

                        <p>Vegetables & Fruits</p>
                        <p>Cold Drinks & Juices</p>
                        <p>Bakery & Biscuits</p>
                        <p>Dry Fruits, Masala & Oil</p>
                        <p>Paan Corner</p>
                        <p>Pharma & Wellness</p>
                        <p>Ice Creams & Frozen Desserts</p>
                        <p>Beauty & Cosmetics</p>
                        <p>Electronics & Electricals</p>
                        <p>Toys & Games</p>

                    </div>
                    <div>
                        <p>Dairy & Breakfast</p>
                        <p>Instant & Frozen Food</p>
                        <p>
                            Sweet Tooth</p>
                        <p>
                            Sauces & Spreads</p>
                        <p>
                            Organic & Premium</p>
                        <p>Cleaning Essentials</p>
                        <p>Personal Care</p>
                        <p>
                            Magazines</p>
                        <p>Stationery Needs</p>
                        <p>
                            Print Store</p>
                    </div>
                    <div>
                        <p>Munchies</p>
                        <p>
                        Tea, Coffee & Health Drinks</p>
                        <p>Atta, Rice & Dal</p>
                        <p>
                        Chicken, Meat & Fish</p>
                        <p>
                        Baby Care</p>
                        <p>
                        Home & Office
                        </p>
                        <p>
                        Pet Care</p>
                        <p>
                        Fashion & Accessories</p>
                        <p>
                        Books</p>
                        <p>Navratri Specials</p>
                    </div>
                </div>
            </div>
            <div className='flex justify-between max-w-[1170px] mx-auto'>
                <div>
                    <p>© Blink Commerce Private Limited, 2016-2025</p>
                </div>
                <div className='flex justify-between gap-3'>
                  <div>
                     <h5>Download App</h5>
                  </div>
                  <div>
                     <img src="https://blinkit.com/d61019073b700ca49d22.png" alt="" className='h-[30px] w-[100px]'/>
                  </div>
                  <div>
                     <img src="https://blinkit.com/8ed033800ea38f24c4f0.png" alt="" className='h-[30px] w-[100px]'/>
                  </div>
                </div>

                <div className='flex justify-between gap-3 mb-8'>
                    <div className='bg-stone-800 h-[40px] w-[40px] cursor-pointer rounded-full social'>
                    <FaFacebookF  className='text-center text-white tex text-[22px] mx-2 mt-2'/>

                    </div>
                    <div className='bg-stone-800 h-[40px] w-[40px] cursor-pointer rounded-full social'>
                    <FaTwitter className='text-center text-white tex text-[22px] mx-2 mt-2'/>


                    </div>
                    <div className='bg-stone-800 h-[40px] w-[40px] cursor-pointer rounded-full social'>
                    <FaInstagram className='text-center text-white tex text-[22px] mx-2 mt-2'/>


                    </div>
                    <div className='bg-stone-800 h-[40px] w-[40px] cursor-pointer rounded-full social'>
                    <FaLinkedinIn className='text-center text-white tex text-[22px] mx-2 mt-2'/>


                    </div>
                    <div className='bg-stone-800 h-[40px] w-[40px] cursor-pointer rounded-full social'>
                    <FaYoutube className='text-center text-white tex text-[22px] mx-2 mt-2'/>

                    </div>
                </div>
            </div>
            <div className='max-w-[1170px] mx-auto'>
               <p>“Blinkit” is owned & managed by "Blink Commerce Private Limited" and is not related, linked or interconnected in whatsoever manner or nature, to “GROFFR.COM” which is a real estate services business operated by “Redstone Consultancy Services Private Limited”.</p>
            </div>
        </div>
    )
}
