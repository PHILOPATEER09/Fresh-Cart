// Shipping Address Type
export interface ShippingAddress {
    details: string;
    phone: string;
    city: string;
}

// User Type
export interface OrderUser {
    _id: string;
    name: string;
    email: string;
    phone: string;
}

// Subcategory Type
export interface Subcategory {
    _id: string;
    name: string;
    slug: string;
    category: string;
}

// Category Type
export interface Category {
    _id: string;
    name: string;
    slug: string;
    image: string;
}

// Brand Type
export interface Brand {
    _id: string;
    name: string;
    slug: string;
    image: string;
}

// Product Type
export interface OrderProduct {
    subcategory: Subcategory[];
    ratingsQuantity: number;
    _id: string;
    title: string;
    imageCover: string;
    category: Category;
    brand: Brand;
    ratingsAverage: number;
    id: string;
}

// Cart Item Type
export interface CartItem {
    count: number;
    product: OrderProduct;
    price: number;
    _id: string;
}

// Order Type
export interface Order {
    shippingAddress: ShippingAddress;
    taxPrice: number;
    shippingPrice: number;
    totalOrderPrice: number;
    paymentMethodType: 'cash' | 'card';
    isPaid: boolean;
    isDelivered: boolean;
    _id: string;
    user: OrderUser;
    cartItems: CartItem[];
    paidAt?: string;
    createdAt: string;
    updatedAt: string;
    id: number;
    __v: number;
}

// Orders Response Type (array of orders)
export type OrdersResponse = Order[];

// Single Order Response Type
export interface OrderResponse {
    order: Order;
}