// Subcategory type
export interface Subcategory {
    _id: string;
    name: string;
    slug: string;
    category: string;
}

// Category type
export interface Category {
    _id: string;
    name: string;
    slug: string;
    image: string;
}

// Brand type
export interface Brand {
    _id: string;
    name: string;
    slug: string;
    image: string;
}

// Product details within cart item
export interface CartProduct {
    subcategory: Subcategory[];
    _id: string;
    title: string;
    quantity: number;
    imageCover: string;
    category: Category;
    brand: Brand;
    ratingsAverage: number;
    id: string;
}

// Individual cart item
export interface CartItem {
    count: number;
    _id: string;
    product: CartProduct;
    price: number;
}

// Cart data object
export interface CartData {
    _id: string;
    cartOwner: string;
    products: CartItem[];
    createdAt: string;
    updatedAt: string;
    __v: number;
    totalCartPrice: number;
}

// Main cart response
export interface CartResponse {
    status: string;
    numOfCartItems: number;
    cartId: string;
    data: CartData;
}