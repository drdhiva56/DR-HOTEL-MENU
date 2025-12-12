export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  isVeg: boolean;
  image?: string;
}

export interface CartItem extends MenuItem {
  quantity: number;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}

export enum MenuCategory {
  STARTERS = "Starters",
  MAINS = "Main Course",
  RICE_NOODLES = "Rice & Noodles",
  BREADS = "Breads",
  BEVERAGES = "Beverages",
  DESSERTS = "Desserts"
}