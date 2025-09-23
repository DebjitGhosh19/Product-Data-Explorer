import axios from "axios";

const API_BASE_URL =
  "http:// https://product-data-explorer-wrcy.onrender.comhost:5000/api";

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 10000, // 10 second timeout
});

// Helper function to check if backend is available
export const checkBackendHealth = async () => {
  try {
    const response = await api.get("/health");
    return response.data.status === "OK";
  } catch (error) {
    console.log("Backend not available:", error.message);
    return false;
  }
};

// Navigation API
export const navigationAPI = {
  getNavigation: async () => {
    try {
      const response = await api.get("/scrape-navigation");
      return response;
    } catch (error) {
      console.log("Navigation API failed, using fallback");
      throw error;
    }
  },
};

// Category API
export const categoryAPI = {
  getCategories: async (navId, url) => {
    try {
      // Try simple categories first (no scraping)
      console.log("Trying simple categories endpoint...");
      const simpleResponse = await api.get(`/simple-categories?navId=${navId}`);
      return simpleResponse;
    } catch (simpleError) {
      console.log("Simple categories failed, trying scraping...");
      try {
        const response = await api.get(
          `/scrape-categories?navId=${navId}&url=${url}`
        );
        return response;
      } catch (error) {
        console.log("Scraping failed, trying test endpoint");
        try {
          const testResponse = await api.get("/test-categories");
          return testResponse;
        } catch (testError) {
          console.log("All APIs failed, using fallback");
          throw error;
        }
      }
    }
  },
};

// Product API
export const productAPI = {
  getProducts: async (catId, page = 1, limit = 20, force = false) => {
    try {
      const response = await api.get(
        `/products/${catId}?page=${page}&limit=${limit}&force=${force}`
      );
      return response;
    } catch (error) {
      console.log("Product API failed, using fallback");
      throw error;
    }
  },
};

// Product Detail API
export const productDetailAPI = {
  getProductDetail: async (productId) => {
    try {
      const response = await api.get(`/product/${productId}`);
      return response;
    } catch (error) {
      console.log("Product detail API failed");
      throw error;
    }
  },

  scrapeProductDetail: async (productId, productUrl = null) => {
    try {
      const response = await api.post(`/scrape/product/${productId}`, {
        productUrl,
      });
      return response;
    } catch (error) {
      console.log("Product detail scraping failed");
      throw error;
    }
  },

  getReviews: async (productId, page = 1, limit = 10) => {
    try {
      const response = await api.get(
        `/product/${productId}/reviews?page=${page}&limit=${limit}`
      );
      return response;
    } catch (error) {
      console.log("Reviews API failed");
      throw error;
    }
  },

  getRating: async (productId) => {
    try {
      const response = await api.get(`/product/${productId}/rating`);
      return response;
    } catch (error) {
      console.log("Rating API failed");
      throw error;
    }
  },
};

export default api;
