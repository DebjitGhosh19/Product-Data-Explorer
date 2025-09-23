import axios from 'axios';

const API_BASE = 'http://localhost:5000/api';

async function testAPI() {
  console.log('🧪 Testing Backend API...\n');

  try {
    // Test 1: Health check
    console.log('1. Testing health endpoint...');
    const healthResponse = await axios.get(`${API_BASE}/health`);
    console.log('✅ Health check passed:', healthResponse.data);
    console.log('');

    // Test 2: Simple categories
    console.log('2. Testing simple categories endpoint...');
    const simpleResponse = await axios.get(`${API_BASE}/simple-categories?navId=test-nav`);
    console.log('✅ Simple categories passed:', simpleResponse.data.count, 'categories');
    console.log('');

    // Test 3: Test categories
    console.log('3. Testing test categories endpoint...');
    const testResponse = await axios.get(`${API_BASE}/test-categories`);
    console.log('✅ Test categories passed:', testResponse.data.count, 'categories');
    console.log('');

    console.log('🎉 All API tests passed! Backend is working correctly.');

  } catch (error) {
    console.error('❌ API test failed:', error.message);
    if (error.response) {
      console.error('Response status:', error.response.status);
      console.error('Response data:', error.response.data);
    }
  }
}

// Run the test
testAPI();
