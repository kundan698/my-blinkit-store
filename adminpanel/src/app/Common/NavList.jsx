'use client'
import { MdInvertColors } from "react-icons/md";
import { IoMdColorWand } from "react-icons/io";
import { SlSizeFullscreen } from "react-icons/sl";
import { RxFontSize } from "react-icons/rx";
import { BiCategory } from "react-icons/bi";
import { MdOutlineCategory } from "react-icons/md";
export let navList = [
    {
        'navName': 'Colors',
        'subMenu':[
            {
                'navName': 'Add Color',
                'navIcon':<MdInvertColors className="text-[20px]"/>,
                'link': '/add-color'
            },
            {
                'navName': 'View Color',
                'navIcon':<IoMdColorWand className="text-[20px]"/>,
                'link': '/view-color'
            },
        ]
    },
    {
        'navName': 'Size',
        'subMenu':[
            {
                'navName': 'Add Size',
                'navIcon':<SlSizeFullscreen  className="text-[17px]"/>,
                'link': '/add-size'
            },
            {
                'navName': 'View Size',
                'navIcon':<RxFontSize   className="text-[17px]"/>,
                'link': '/view-size'
            },
        ]
    },

    {
        'navName': 'DairyCategory',
        'subMenu':[
            {
                'navName': 'dairy-category',
                'navIcon':<SlSizeFullscreen  className="text-[17px]"/>,
                'link': '/dairy-category'
            },
            {
                'navName': 'View Size',
                'navIcon':<RxFontSize   className="text-[17px]"/>,
                'link': '/view-size'
            },
        ]
    },

    {
        'navName': 'Dairy SubCategory',
        'subMenu':[
            {
                'navName': 'dairy-subcategory',
                'navIcon':<SlSizeFullscreen  className="text-[17px]"/>,
                'link': '/dairy-subcat'
            },
            {
                'navName': 'View Size',
                'navIcon':<RxFontSize   className="text-[17px]"/>,
                'link': '/view-size'
            },
        ]
    },


    {
        'navName': 'Dairy Product',
        'subMenu':[
            {
                'navName': 'dairy-product',
                'navIcon':<SlSizeFullscreen  className="text-[17px]"/>,
                'link': '/dairy-product'
            },
            {
                'navName': 'View Size',
                'navIcon':<RxFontSize   className="text-[17px]"/>,
                'link': '/view-size'
            },
        ]
    },

    {
        'navName': 'Tobacco-Category',
        'subMenu':[
            {
                'navName': 'tobacco-cat',
                'navIcon':<SlSizeFullscreen  className="text-[17px]"/>,
                'link': '/tobacco-cat'
            },
            {
                'navName': 'View Size',
                'navIcon':<RxFontSize   className="text-[17px]"/>,
                'link': '/view-size'
            },
        ]
    },

    {
        'navName': 'Tobacco-SubCategory',
        'subMenu':[
            {
                'navName': 'tobacco-subcat',
                'navIcon':<SlSizeFullscreen  className="text-[17px]"/>,
                'link': '/tobacco-subcat'
            },
            {
                'navName': 'View Size',
                'navIcon':<RxFontSize   className="text-[17px]"/>,
                'link': '/view-size'
            },
        ]
    },

    {
        'navName': 'Tobacco-Product',
        'subMenu':[
            {
                'navName': 'tobacco-product',
                'navIcon':<SlSizeFullscreen  className="text-[17px]"/>,
                'link': '/tobacco-product'
            },
            {
                'navName': 'View Size',
                'navIcon':<RxFontSize   className="text-[17px]"/>,
                'link': '/view-size'
            },
        ]
    },

    {
        'navName': 'Snacks Category',
        'subMenu':[
            {
                'navName': 'snacks-cat',
                'navIcon':<SlSizeFullscreen  className="text-[17px]"/>,
                'link': '/snacks-cat'
            },
            {
                'navName': 'View Size',
                'navIcon':<RxFontSize   className="text-[17px]"/>,
                'link': '/view-size'
            },
        ]
    },

    {
        'navName': 'Snacks SubCategory',
        'subMenu':[
            {
                'navName': 'snacks-subcat',
                'navIcon':<SlSizeFullscreen  className="text-[17px]"/>,
                'link': '/snacks-subcat'
            },
            {
                'navName': 'View Size',
                'navIcon':<RxFontSize   className="text-[17px]"/>,
                'link': '/view-size'
            },
        ]
    },

    {
        'navName': 'Snacks Product',
        'subMenu':[
            {
                'navName': 'snack-product',
                'navIcon':<SlSizeFullscreen  className="text-[17px]"/>,
                'link': '/snack-product'
            },
            {
                'navName': 'View Size',
                'navIcon':<RxFontSize   className="text-[17px]"/>,
                'link': '/view-size'
            },
        ]
    },
    {
        'navName': 'Parent Category',
        'subMenu':[
            {
                'navName': 'Add Parent Category',
                   'navIcon':<BiCategory    className="text-[17px]"/>,
                'link': '/add-parent-category'
            },
            {
                'navName': 'View Parent Category',
                'navIcon':<MdOutlineCategory  className="text-[17px]"/>,
                'link': '/view-parent-category'
            },
        ]
    },
    {
        'navName': 'Sub Category',
        'subMenu':[
            {
                'navName': 'Add Sub Category',
                'link': '/add-sub-category'
            },
            {
                'navName': 'View Sub Category',
                'link': '/view-sub-category'
            },
        ]
    },
    {
        'navName': 'Product',
        'subMenu':[
            {
                'navName': 'Add Product',
                'link': '/add-product'
            },
            {
                'navName': 'View Product',
                'link': '/view-product'
            },
        ]
    },
   
    {
        'navName': 'Story',
        'subMenu':[
            {
                'navName': 'Add Story',
                'link': '/add-story'
            },
            {
                'navName': 'View Story',
                'link': '/view-story'
            },
        ]
    },
    {
        'navName': 'Slider',
        'subMenu':[
            {
                'navName': 'Slider Details',
                'link': '/slider-detail'
            },
            {
                'navName': 'View Slider',
                'link': '/view-slider'
            },
        ]
    },
    {
        'navName': 'Oreder',
        'subMenu':[
            {
                'navName': 'add-order',
                'link': '/add-order'
            },
            {
                'navName': 'View-Order',
                'link': '/view-order'
            },
        ]
    },
    {
        'navName': 'user',
        'subMenu':[
            {
                'navName': 'view-user',
                'link': '/view-user'
            },
            {
                'navName': 'view-user',
                'link': '/view-user'
            },
            
        ]
    },
   
    
]