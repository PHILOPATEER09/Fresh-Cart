"use server";

import axios, { AxiosRequestConfig } from "axios";
import { ProductsResponse, SingleProductResponse } from "../types/products.types";

export async function getProducts(): Promise<ProductsResponse> {
  try {
    const { data } = await axios.get("https://ecommerce.routemisr.com/api/v1/products");
    console.log("API Response:", data);
    return data;
  } catch (error) {
    console.error("Error fetching products:", error);

    return {
      results: 0,
      metadata: {
        currentPage: 1,
        numberOfPages: 0,
        limit: 0
      },
      data: []
    };
  }
}

export async function getProductById({ id }: { id: string }): Promise<SingleProductResponse> {
  try {
    const { data } = await axios.get(`https://ecommerce.routemisr.com/api/v1/products/${id}`);
    console.log("Product API Response:", data);
    return data;
  } catch (error) {
    console.error("Error fetching product:", error);

    return {
      status: "error",
      message: "Product not found",
      data: null
    };
  }
}
