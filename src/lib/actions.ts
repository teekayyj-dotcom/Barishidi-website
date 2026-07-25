"use server";

import { searchProducts, getFeaturedProducts, getTopCategories } from './api';

export const searchProductsAction = async (search: string) => {
  return await searchProducts(search);
};

export const getFeaturedProductsAction = async () => {
  return await getFeaturedProducts();
};

export const getTopCategoriesAction = async () => {
  return await getTopCategories();
};
