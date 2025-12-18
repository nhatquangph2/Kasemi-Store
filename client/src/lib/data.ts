import mugImg from "@assets/generated_images/ceramic_mug_product_shot.png";
import bearImg from "@assets/generated_images/plush_keychain_product_shot.png";
import postcardsImg from "@assets/generated_images/postcard_set_product_shot.png";
import candleImg from "@assets/generated_images/scented_candle_product_shot.png";

export interface Product {
  id: number;
  name: string;
  price: number;
  category: string;
  image: string;
  description: string;
  new?: boolean;
  stock: number;
}

export const products: Product[] = [
  {
    id: 1,
    name: "Floral Ceramic Mug",
    price: 180000,
    category: "Home",
    image: mugImg,
    description: "Hand-crafted ceramic mug with delicate floral patterns. Perfect for your morning coffee or tea rituals.",
    new: true,
    stock: 25
  },
  {
    id: 2,
    name: "Soft Bear Keychain",
    price: 85000,
    category: "Accessories",
    image: bearImg,
    description: "Adorable plush bear keychain. A soft and cute companion for your keys or bag.",
    new: true,
    stock: 50
  },
  {
    id: 3,
    name: "Nature Postcard Set",
    price: 120000,
    category: "Stationery",
    image: postcardsImg,
    description: "Set of 5 artistic postcards featuring serene nature illustrations. Printed on high-quality cardstock.",
    stock: 100
  },
  {
    id: 4,
    name: "Soy Scented Candle",
    price: 250000,
    category: "Home",
    image: candleImg,
    description: "Hand-poured soy wax candle with a calming lavender and vanilla scent. minimalistic glass jar.",
    new: true,
    stock: 15
  },
  {
    id: 5,
    name: "Minimalist Note Pad",
    price: 65000,
    category: "Stationery",
    image: postcardsImg, // Reusing for mock
    description: "Clean, unlined notepad for your daily thoughts and sketches. Premium paper quality.",
    stock: 30
  },
  {
    id: 6,
    name: "Ceramic Coaster Set",
    price: 150000,
    category: "Home",
    image: mugImg, // Reusing for mock
    description: "Set of 4 matching ceramic coasters. Protects your surfaces with style.",
    stock: 40
  }
];

export const categories = ["All", "Home", "Stationery", "Accessories"];

export type OrderStatus = 'Mới' | 'Đã xác nhận' | 'Đang giao' | 'Hoàn tất' | 'Hủy';

export interface Order {
  id: string;
  customerName: string;
  email: string;
  phone: string;
  address: string;
  items: { productName: string; quantity: number; price: number }[];
  totalAmount: number;
  paymentMethod: 'COD' | 'Bank Transfer';
  status: OrderStatus;
  date: string;
  adminNote?: string; // New field for internal admin notes
}

export const mockOrders: Order[] = [
  {
    id: "ORD-001",
    customerName: "Nguyen Van A",
    email: "a.nguyen@example.com",
    phone: "0901234567",
    address: "123 Le Loi, District 1, HCMC",
    items: [
      { productName: "Floral Ceramic Mug", quantity: 2, price: 180000 },
      { productName: "Soft Bear Keychain", quantity: 1, price: 85000 }
    ],
    totalAmount: 445000,
    paymentMethod: "COD",
    status: "Mới",
    date: "2023-10-25",
    adminNote: ""
  },
  {
    id: "ORD-002",
    customerName: "Tran Thi B",
    email: "b.tran@example.com",
    phone: "0909876543",
    address: "456 Nguyen Hue, District 1, HCMC",
    items: [
      { productName: "Soy Scented Candle", quantity: 1, price: 250000 }
    ],
    totalAmount: 250000,
    paymentMethod: "Bank Transfer",
    status: "Đang giao",
    date: "2023-10-24",
    adminNote: "GHTK Code: 12345678"
  },
  {
    id: "ORD-003",
    customerName: "Le Van C",
    email: "c.le@example.com",
    phone: "0912345678",
    address: "789 Vo Van Kiet, District 5, HCMC",
    items: [
      { productName: "Nature Postcard Set", quantity: 3, price: 120000 }
    ],
    totalAmount: 360000,
    paymentMethod: "COD",
    status: "Hoàn tất",
    date: "2023-10-20",
    adminNote: ""
  }
];

export interface ShopSettings {
  zaloLink: string;
  telegramLink: string;
}

// Initial mock settings
export const initialShopSettings: ShopSettings = {
  zaloLink: "https://zalo.me/0901234567",
  telegramLink: "https://t.me/kasemistore"
};
