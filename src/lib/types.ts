export interface Wholesaler {
  id: string;
  name: string;
  country: string;
  logoId: string;
  description: string;
  contact: {
    email: string;
    phone: string;
    address: string;
  };
}

export interface Category {
  id: string;
  name: string;
}

export interface Product {
  id: string;
  name:string;
  description: string;
  price: number;
  currency: string;
  imageIds: string[];
  categoryId: string;
  wholesalerId: string;
  stock: number;
}

export interface Order {
  id: string;
  productId: string;
  quantity: number;
  totalPrice: number;
  status: 'Pending' | 'Shipped' | 'Delivered' | 'Cancelled';
  orderDate: string;
  customer: {
    name: string;
    email: string;
  };
}
