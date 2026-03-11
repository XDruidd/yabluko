import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './object/App.tsx'
import Sidebar from './object/sidebar.tsx'
import foto from "./assets/iphone-17-pro-max-256-gb-orange-now-1.png.webp"

let phone = [
  {categoryDescript:"iPhone 17 Pro Max", path:"#"},
  {categoryDescript:"iPhone 17 Pro", path:"#"},
  {categoryDescript:"iPhone 17 Air", path:"#"},
  {categoryDescript:"iPhone 17", path:"#"},
  {categoryDescript:"iPhone 17e", path:"#"},
  {categoryDescript:"iPhone 16e", path:"#"},
  {categoryDescript:"iPhone 16", path:"#"},
  {categoryDescript:"iPhone 16 Plus", path:"#"},
  {categoryDescript:"iPhone 16 Pro", path:"#"},
  {categoryDescript:"iPhone 16 Pro Max", path:"#"},
  {categoryDescript:"iPhone 15", path:"#"},
  {categoryDescript:"iPhone 15 Plus", path:"#"},
  {categoryDescript:"iPhone 15 Pro Max", path:"#"},
  {categoryDescript:"iPhone 14 Plus", path:"#"},
  {categoryDescript:"iPhone 14", path:"#"},
  {categoryDescript:"iPhone 13", path:"#"},
  {categoryDescript:"iPhone 11", path:"#"},
]
let сheckBoxArr = [
  {
    categoryTitle: "Ємність",
    value: [
      {
        categoryDescript: "1 Тб",
      },
      {
        categoryDescript: "2 Тб",
      },
      {
        categoryDescript: "64 Гб",
      },
      {
        categoryDescript: "128 Гб",
      },
      {
        categoryDescript: "256 Гб",
      },
      {
        categoryDescript: "512 Гб",
      }
    ]
  },
  {
    categoryTitle: "SIM карта",
    value: [
      {
        categoryDescript: "Підтримка nano\u2013SIM и eSIM",
      },
      {
        categoryDescript: "eSim",
      }
    ]
  },
  {
    categoryTitle: "Матеріал корпусу",
    value: [
      {
        categoryDescript: "Алюміній, скло",
      }
    ]
  },
  {
    categoryTitle: "Колір",
    typeCheck: "color",
    value: [
      {
        categoryDescript: "Black",
        path: "#000000"
      },
      {
        categoryDescript: "White",
        path: "#ffffff"
      },
      {
        categoryDescript: "Product (RED)",
        path: "#a5282c"
      },
      {
        categoryDescript: "Green",
        path: "#669457"
      },
      {
        categoryDescript: "Blue",
        path: "#125c97"
      },
      {
        categoryDescript: "Yellow",
        path: "#fffe00"
      },
      {
        categoryDescript: "Purple",
        path: "#efceff"
      },
      {
        categoryDescript: "Midnight",
        path: "#044081"
      },
      {
        categoryDescript: "Starlight",
        path: "#f3f1f1"
      },
      {
        categoryDescript: "Pink",
        path: "#ff80d2"
      },
      {
        categoryDescript: "Deep Purple",
        path: "#7840b0"
      },
      {
        categoryDescript: "Silver",
        path: "#e4e4e2"
      },
      {
        categoryDescript: "Space Black",
        path: "#181616"
      },
      {
        categoryDescript: "Gold",
        path: "#dfccb7"
      },
      {
        categoryDescript: "White Titanium",
        path: "#f5f5f5"
      },
      {
        categoryDescript: "Blue Titanium",
        path: "#04353f"
      },
      {
        categoryDescript: "Natural Titanium",
        path: "#959183"
      },
      {
        categoryDescript: "Black Titanium",
        path: "#242323"
      },
      {
        categoryDescript: "Ultramarine",
        path: "#aaaaf9"
      },
      {
        categoryDescript: "Teal",
        path: "#adddd8"
      },
      {
        categoryDescript: "Desert Titanium",
        path: "#d28b65"
      },
      {
        categoryDescript: "Lavender",
        path: "#d4b1f2"
      },
      {
        categoryDescript: "Sage",
        path: "#84ccd2"
      },
      {
        categoryDescript: "Mist Blue",
        path: "#bdcde4"
      },
      {
        categoryDescript: "Sky Blue",
        path: "#beedf9"
      },
      {
        categoryDescript: "Deep Blue",
        path: "#44456f"
      },
      {
        categoryDescript: "Cosmic Orange",
        path: "#d38517"
      }
    ]
  },
  {categoryTitle: "Оперативна пам'ять",
    value: [
      {
        categoryDescript: "8 Гб",
      },      
      {
        categoryDescript: "12 Гб",
      },
    ]
  },
  {categoryTitle: "Модель",
    value: [
      {
        categoryDescript: "IPhone 11",
      },      
      {
        categoryDescript: "IPhone 13",
      },      
      {
        categoryDescript: "IPhone 14",
      },      
      {
        categoryDescript: "IPhone 14 Pro",
      },      
      {
        categoryDescript: "IPhone 14 Pro Max",
      },            
      {
        categoryDescript: "IPhone 14 Pro Max e-sim",
      },  
      {
        categoryDescript: "IPhone 14 e-sim",
      },        
      {
        categoryDescript: "IPhone 14 Pro e-sim",
      },        
      {
        categoryDescript: "IPhone 14 Plus e-sim",
      },      
      {
        categoryDescript: "IPhone 15",
      },      
      {
        categoryDescript: "IPhone 15 Plus",
      },      
      {
        categoryDescript: "IPhone 15 Pro Max",
      },      
      {
        categoryDescript: "IPhone 16",
      },      
      {
        categoryDescript: "IPhone 16 Plus",
      },      
      {
        categoryDescript: "IPhone 16 Pro",
      },      
      {
        categoryDescript: "IPhone 16 Pro Max",
      },      
      {
        categoryDescript: "IPhone 16e",
      },      
      {
        categoryDescript: "IPhone 17",
      },      
      {
        categoryDescript: "IPhone 17 Air",
      },      
      {
        categoryDescript: "IPhone 17 Pro",
      },      
      {
        categoryDescript: "IPhone 17 ProMax",
      },      
      {
        categoryDescript: "IPhone 17e",
      }
    ]
  },
  {
    categoryTitle: "Діагональ",
    value: [
      {
        categoryDescript: "6.1",
      }
    ]
  },
  {
    categoryTitle: "SIM карта",
    value: [
      {
        categoryDescript: "Підтримка nano\u2013SIM и eSIM",
      },
      {
        categoryDescript: "eSim",
      }
    ]
  },
  {
    categoryTitle: "Dual Sim",
    value: [
      {
        categoryDescript: "Немає",
      },
      {
        categoryDescript: "Є",
      }
    ]
  },
]

let cards = [
  {
    src: [foto, foto],
    name: "iPhone 17 Pro Max 256GB Cosmic Orange",
    price: 73967,
    isStoke: true,
    reviewsCount: 10,
    star: 4
  },
  {
    src: ["https://yabloki.ua/media/cache/sylius_shop_product_thumbnail/ff/f0/iphone-16-128-gb-black-5.png.webp", foto],
    name: "iPhone 17 Pro Max 256GB Cosmic Orange",
    price: 73967,
    discount: 68999,
    isStoke: true
  },
  {
    src: [foto, foto],
    name: "iPhone 17 Pro Max 256GB Cosmic Orange",
    price: 73967,
    discount: 68999,
    isStoke: true
  },
  {
    src: [foto],
    name: "iPhone 17 Pro Max 256GB Cosmic Orange",
    price: 73967,
    discount: 68999,
    isStoke: true
  },
  {
    src: [foto, foto],
    name: "iPhone 17 Pro Max 256GB Cosmic Orange",
    price: 73967,
    discount: 68999,
    isStoke: true
  },
  {
    src: ["https://yabloki.ua/media/cache/sylius_shop_product_thumbnail/ff/f0/iphone-16-128-gb-black-5.png.webp"],
    name: "iPhone 17 Pro Max 256GB Cosmic Orange",
    price: 73967,
    discount: 68999,
    isStoke: true,
    reviewsCount: 225,
    star: 2
  },
  {
    src: [foto, foto],
    name: "iPhone 17 Pro Max 256GB Cosmic Orange",
    price: 73967,
    discount: 68999,
    isStoke: true
  },
  {
    src: [foto],
    name: "iPhone 17 Pro Max 256GB Cosmic Orange",
    price: 73967,
    discount: 68999,
    isStoke: true
  },
  {
    src: [foto, foto],
    name: "iPhone 17 Pro Max 256GB Cosmic Orange",
    price: 73967,
    discount: 68999,
    isStoke: true
  },
  {
    src: [foto, foto],
    name: "iPhone 17 Pro Max 256GB Cosmic Orange",
    price: 73967,
    discount: 68999,
    isStoke: true
  },
  {
    src: [foto, foto],
    name: "iPhone 17 Pro Max 256GB Cosmic Orange",
    price: 73967,
    discount: 68999,
    isStoke: true
  },
  {
    src: [foto, foto],
    name: "iPhone 17 Pro Max 256GB Cosmic Orange",
    price: 73967,
    discount: 68999,
    isStoke: true
  },
  
  {
    src: [foto, foto],
    name: "iPhone 17 Pro Max 256GB Cosmic Orange",
    price: 73967,
    isStoke: true
  },
  {
    src: [foto, foto],
    name: "iPhone 17 Pro Max 256GB Cosmic Orange",
    price: 73967,
    discount: 68999,
    isStoke: true
  },
  {
    src: [foto, foto],
    name: "iPhone 17 Pro Max 256GB Cosmic Orange",
    price: 73967,
    discount: 68999,
    isStoke: true
  },
  {
    src: [foto],
    name: "iPhone 17 Pro Max 256GB Cosmic Orange",
    price: 73967,
    discount: 68999,
    isStoke: true
  },
  {
    src: [foto, foto],
    name: "iPhone 17 Pro Max 256GB Cosmic Orange",
    price: 73967,
    discount: 68999,
    isStoke: true
  },
  {
    src: [foto],
    name: "iPhone 17 Pro Max 256GB Cosmic Orange",
    price: 73967,
    discount: 68999,
    isStoke: true
  },
  {
    src: [foto, foto],
    name: "iPhone 17 Pro Max 256GB Cosmic Orange",
    price: 73967,
    discount: 68999,
    isStoke: true
  },
  {
    src: [foto],
    name: "iPhone 17 Pro Max 256GB Cosmic Orange",
    price: 73967,
    discount: 68999,
    isStoke: true
  },
  {
    src: [foto, foto],
    name: "iPhone 17 Pro Max 256GB Cosmic Orange",
    price: 73967,
    discount: 68999,
    isStoke: true
  },
  {
    src: [foto, foto],
    name: "iPhone 17 Pro Max 256GB Cosmic Orange",
    price: 73967,
    discount: 68999,
    isStoke: true
  },
  {
    src: [foto, foto],
    name: "iPhone 17 Pro Max 256GB Cosmic Orange",
    price: 73967,
    discount: 68999,
    isStoke: true
  },
  {
    src: [foto, foto],
    name: "iPhone 17 Pro Max 256GB Cosmic Orange",
    price: 73967,
    discount: 68999,
    isStoke: true
  },
  {
    src: [foto, foto],
    name: "iPhone 17 Pro Max 256GB Cosmic Orange",
    price: 73967,
    discount: 68999,
    isStoke: true
  },
  {
    src: [foto, foto],
    name: "iPhone 17 Pro Max 256GB Cosmic Orange",
    price: 73967,
    discount: 68999,
    isStoke: true
  },
  {
    src: [foto, foto],
    name: "iPhone 17 Pro Max 256GB Cosmic Orange",
    price: 73967,
    discount: 68999,
    isStoke: true
  },
  {
    src: [foto, foto],
    name: "iPhone 17 Pro Max 256GB Cosmic Orange",
    price: 73967,
    discount: 68999,
    isStoke: true
  },
]
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <div className="containerMain">
      <Sidebar category={phone} minPrice={0} maxPrice={109999} checkBox={сheckBoxArr} />
      <App cards={cards} />
    </div>
  </StrictMode>,
)