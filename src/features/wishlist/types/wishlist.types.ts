export interface AddToWishlistResponse {
    status: string;
    message: string;
    data: string[];
}

export interface GetWishlistResponse {
    status: string;
    count: number;
    data: WishlistProduct[];
}

export interface WishlistProduct {
    sold: number;
    images: string[];
    subcategory: Subcategory[];
    ratingsQuantity: number;
    _id: string;
    title: string;
    slug: string;
    description: string;
    quantity: number;
    price: number;
    priceAfterDiscount?: number;
    availableColors?: string[];
    imageCover: string;
    category: Category;
    brand: Brand;
    ratingsAverage: number;
    createdAt: string;
    updatedAt: string;
    __v: number;
    id: string;
}

interface Subcategory {
    _id: string;
    name: string;
    slug: string;
    category: string;
}

interface Category {
    _id: string;
    name: string;
    slug: string;
    image: string;
}

interface Brand {
    _id: string;
    name: string;
    slug: string;
    image: string;
}

export interface RemoveFromWishlistResponse {
    status: string;
    message: string;
    data: string[];
}