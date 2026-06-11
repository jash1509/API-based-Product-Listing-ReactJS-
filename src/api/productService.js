/**
 * Product Service
 * Handles fetching product list data from the API endpoint
 */

export const fetchProducts = async () => {
  try {
    const response = await fetch('/products.json');
    if (!response.ok) {
      throw new Error(`Failed to fetch product data (HTTP ${response.status}: ${response.statusText})`);
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error in productService.fetchProducts:', error);
    throw new Error(error.message || 'Network error occurred while fetching catalog.');
  }
};
