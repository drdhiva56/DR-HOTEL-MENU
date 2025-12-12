import { MenuCategory, MenuItem } from './types';

export const APP_TITLE = "DR HOTEL";
export const CURRENCY_SYMBOL = "$";

export const MENU_ITEMS: MenuItem[] = [
  // Starters
  {
    id: "s1",
    name: "Crispy Corn",
    description: "Sweet corn kernels fried to perfection with spices.",
    price: 6.50,
    category: MenuCategory.STARTERS,
    isVeg: true,
  },
  {
    id: "s2",
    name: "Chicken 65",
    description: "Spicy, deep-fried chicken dish originating from Chennai.",
    price: 9.00,
    category: MenuCategory.STARTERS,
    isVeg: false,
  },
  {
    id: "s3",
    name: "Paneer Tikka",
    description: "Chunks of paneer marinated in spices and grilled in a tandoor.",
    price: 8.50,
    category: MenuCategory.STARTERS,
    isVeg: true,
  },
  
  // Mains
  {
    id: "m1",
    name: "Butter Chicken",
    description: "Chicken in a mildly spiced tomato sauce.",
    price: 14.00,
    category: MenuCategory.MAINS,
    isVeg: false,
  },
  {
    id: "m2",
    name: "Paneer Butter Masala",
    description: "Rich and creamy curry made with paneer, spices, onions, tomatoes.",
    price: 12.00,
    category: MenuCategory.MAINS,
    isVeg: true,
  },
  {
    id: "m3",
    name: "Dal Tadka",
    description: "Lentils tempered with ghee and spices.",
    price: 10.00,
    category: MenuCategory.MAINS,
    isVeg: true,
  },

  // Rice & Noodles
  {
    id: "r1",
    name: "Chicken Biryani",
    description: "Aromatic basmati rice cooked with spiced chicken and herbs.",
    price: 15.00,
    category: MenuCategory.RICE_NOODLES,
    isVeg: false,
  },
  {
    id: "r2",
    name: "Veg Fried Rice",
    description: "Stir-fried rice with mixed vegetables.",
    price: 11.00,
    category: MenuCategory.RICE_NOODLES,
    isVeg: true,
  },
  
  // Breads
  {
    id: "b1",
    name: "Garlic Naan",
    description: "Leavened flatbread topped with garlic and butter.",
    price: 3.00,
    category: MenuCategory.BREADS,
    isVeg: true,
  },
  {
    id: "b2",
    name: "Tandoori Roti",
    description: "Whole wheat flatbread cooked in a tandoor.",
    price: 2.50,
    category: MenuCategory.BREADS,
    isVeg: true,
  },

  // Beverages
  {
    id: "bev1",
    name: "Fresh Lime Soda",
    description: "Refreshing lemon drink, sweet or salted.",
    price: 4.00,
    category: MenuCategory.BEVERAGES,
    isVeg: true,
  },
  {
    id: "bev2",
    name: "Mango Lassi",
    description: "Yogurt-based drink with mango pulp.",
    price: 5.00,
    category: MenuCategory.BEVERAGES,
    isVeg: true,
  },
  
  // Desserts
  {
    id: "d1",
    name: "Gulab Jamun",
    description: "Soft milk-solid berry sized balls dipped in sugar syrup.",
    price: 6.00,
    category: MenuCategory.DESSERTS,
    isVeg: true,
  },
  {
    id: "d2",
    name: "Brownie with Ice Cream",
    description: "Warm chocolate brownie served with vanilla ice cream.",
    price: 8.00,
    category: MenuCategory.DESSERTS,
    isVeg: true,
  }
];