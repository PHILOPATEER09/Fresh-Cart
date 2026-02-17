'use server';

import axios, { AxiosRequestConfig } from "axios";
import { CategoriesResponse } from "../types/categories.types";

export async function getAllCategories(): Promise<CategoriesResponse> {
  try {
    const { data } = await axios.get<CategoriesResponse>(
      "https://ecommerce.routemisr.com/api/v1/categories"
    );

    console.log("API Response:", data);
    return data;
  } catch (error) {
    console.error("Error fetching categories:", error);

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
