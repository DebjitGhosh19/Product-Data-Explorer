import axios from 'axios';

const API_BASE = 'http://localhost:5000/api';

async function testProductDetailAPI() {
  console.log('🧪 Testing Product Detail API...\n');

  try {
    // Test 1: Get product detail (should return sample data if not scraped)
    console.log('1. Testing get product detail...');
    const detailResponse = await axios.get(`${API_BASE}/product/sample-product`);
    console.log('✅ Product detail response:', {
      success: detailResponse.data.success,
      hasProductDetail: !!detailResponse.data.productDetail,
      hasFullDetails: detailResponse.data.hasFullDetails,
      reviewsCount: detailResponse.data.reviews?.length || 0
    });
    console.log('');

    // Test 2: Get rating
    console.log('2. Testing get rating...');
    const ratingResponse = await axios.get(`${API_BASE}/product/sample-product/rating`);
    console.log('✅ Rating response:', ratingResponse.data);
    console.log('');

    // Test 3: Get reviews
    console.log('3. Testing get reviews...');
    const reviewsResponse = await axios.get(`${API_BASE}/product/sample-product/reviews`);
    console.log('✅ Reviews response:', {
      success: reviewsResponse.data.success,
      reviewsCount: reviewsResponse.data.reviews?.length || 0
    });
    console.log('');

    // Test 4: Scrape product detail (on-demand)
    console.log('4. Testing scrape product detail...');
    try {
      const scrapeResponse = await axios.post(`${API_BASE}/scrape/product/sample-product`, {
        productUrl: 'https://www.worldofbooks.com/en-gb/products/sample-book'
      });
      console.log('✅ Scrape response:', {
        success: scrapeResponse.data.success,
        hasProductDetail: !!scrapeResponse.data.productDetail,
        reviewsCount: scrapeResponse.data.reviews?.length || 0
      });
    } catch (scrapeError) {
      console.log('⚠️ Scrape failed (expected for test URL):', scrapeError.response?.status || scrapeError.message);
    }
    console.log('');

    console.log('🎉 Product Detail API tests completed!');

  } catch (error) {
    console.error('❌ API test failed:', error.message);
    if (error.response) {
      console.error('Response status:', error.response.status);
      console.error('Response data:', error.response.data);
    }
  }
}

// Run the test
testProductDetailAPI();
