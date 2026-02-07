export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  priceRange?: string;
  image: string;
  category: string;
}

export interface Accompaniment {
  id: string;
  name: string;
  price: number;
}

export interface CartItem {
  id: string;
  menuItem: MenuItem;
  quantity: number;
  accompaniments: Accompaniment[];
  specialInstructions?: string;
}

export interface CustomerInfo {
  firstName: string;
  lastName: string;
  phone: string;
  address: string;
}
