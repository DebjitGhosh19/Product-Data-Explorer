import React, { useState, useEffect } from 'react';
import { productAPI } from '../services/api';
import Header from '../components/Header';

const Products = ({ catId, catTitle, navTitle, onNavigate, onBack, pageData }) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [limit] = useState(12); // Products per page
  const [source, setSource] = useState('');

  useEffect(() => {
    if (catId) {
      fetchProducts();
    }
  }, [catId, currentPage]);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const response = await productAPI.getProducts(catId, currentPage, limit, true);
      
      if (response.data.success) {
        setProducts(response.data.products || []);
        setSource(response.data.source || '');
        // Calculate total pages based on limit
        const estimatedTotalPages = Math.max(1, Math.ceil((response.data.products?.length || 0) / limit));
        setTotalPages(estimatedTotalPages);
        setError(null);
      } else {
        setError(response.data.message || 'Failed to load products');
        setProducts([]);
      }
    } catch (err) {
      console.error('Error fetching products:', err);
      setError('Failed to load products');
      setProducts([]);
    } finally {
      setLoading(false);
    }
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleProductClick = (product) => {
    if (onNavigate) {
      onNavigate('product-detail', { 
        productId: product.source_id || product._id || 'sample-product',
        catId: catId,
        catTitle: catTitle,
        navTitle: navTitle
      });
    }
  };

  const renderPagination = () => {
    if (totalPages <= 1) return null;

    const pages = [];
    const maxVisiblePages = 5;
    
    let startPage = Math.max(1, currentPage - Math.floor(maxVisiblePages / 2));
    let endPage = Math.min(totalPages, startPage + maxVisiblePages - 1);
    
    if (endPage - startPage + 1 < maxVisiblePages) {
      startPage = Math.max(1, endPage - maxVisiblePages + 1);
    }

    // Previous button
    pages.push(
      <button
        key="prev"
        onClick={() => handlePageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className={`px-3 py-2 rounded-lg ${
          currentPage === 1
            ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
            : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-300'
        }`}
      >
        ← Previous
      </button>
    );

    // Page numbers
    for (let i = startPage; i <= endPage; i++) {
      pages.push(
        <button
          key={i}
          onClick={() => handlePageChange(i)}
          className={`px-3 py-2 rounded-lg ${
            i === currentPage
              ? 'bg-blue-600 text-white'
              : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-300'
          }`}
        >
          {i}
        </button>
      );
    }

    // Next button
    pages.push(
      <button
        key="next"
        onClick={() => handlePageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className={`px-3 py-2 rounded-lg ${
          currentPage === totalPages
            ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
            : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-300'
        }`}
      >
        Next →
      </button>
    );

    return (
      <div className="flex justify-center items-center space-x-2 mt-8">
        {pages}
      </div>
    );
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading products...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="text-red-500 text-6xl mb-4">⚠️</div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Error</h2>
          <p className="text-gray-600 mb-4">{error}</p>
          <div className="space-x-4">
            <button 
              onClick={fetchProducts}
              className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
            >
              Try Again
            </button>
            <button 
              onClick={onBack}
              className="bg-gray-600 text-white px-6 py-2 rounded-lg hover:bg-gray-700 transition-colors"
            >
              Go Back
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Sample products that match the screenshot
  const sampleProducts = [
    {
      title: "Yellowface",
      author: "Rebecca F Kuang",
      price: 3.90,
      image_url: null,
      source_url: "/products/yellowface",
      badge: "THE NUMBER ONE GLOBAL SENSATION"
    },
    {
      title: "Tomorrow, and Tomorrow, and Tomorrow",
      author: "Gabrielle Zevin", 
      price: 3.90,
      image_url: null,
      source_url: "/products/tomorrow-and-tomorrow",
      badge: "THE MULTI-MILLION COPY BESTSELLER",
      review: "Addictive, hugely entertaining"
    },
    {
      title: "The Seven Husbands of Evelyn Hugo",
      author: "Taylor Jenkins Reid",
      price: 4.30,
      image_url: null,
      source_url: "/products/seven-husbands",
      badge: "SUNDAY TIMES BESTSELLER",
      subtext: "From the author of Daisy Jones & The Six"
    },
    {
      title: "No One Saw a Thing",
      author: "Andrea Mara",
      price: 3.90,
      image_url: null,
      source_url: "/products/no-one-saw",
      badge: "THE NO.1 BESTSELLER",
      review: "Provocative, hugely entertaining"
    },
    {
      title: "The Midnight Library",
      author: "Matt Haig",
      price: 3.79,
      image_url: null,
      source_url: "/products/midnight-library",
      badge: "THE MULTI-MILLION COPY BESTSELLER",
      review: "Hugely entertaining"
    }
  ];

  const displayProducts = products.length > 0 ? products : sampleProducts;

  return (
    <div className="min-h-screen bg-white">
      <Header onNavigate={onNavigate} />
      
      {/* Page Description */}
      <div className="bg-gray-50 border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <p className="text-gray-600 text-center">
            Whether you're looking for the next big thing in popular fiction and scouring top 10 best-seller lists for your next big read, or feeling ripe and ready to devour a long-loved classic, you can search through thousands of cheap fiction books right here.
          </p>
        </div>
      </div>

      {/* Main Content */}
      <main id="main" tabIndex="-1" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8" role="main" aria-labelledby="products-heading">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          
          {/* Left Sidebar - Filters */}
          <div className="lg:col-span-1">
            <div className="sticky top-8">
              <div className="bg-white rounded-lg shadow-md p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Filters</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Close all</span>
                    <span className="text-sm font-medium text-gray-900">840,420 products</span>
                  </div>
                  
                  <div>
                    <h4 className="font-medium text-gray-900 mb-3">Categories</h4>
                    <div className="space-y-2">
                      {['Modern Fiction', 'Crime & Mystery', 'Thriller & Suspense', 'Romance', 'Graphic Novels', 'Fantasy'].map((category, index) => (
                        <label key={index} className="flex items-center">
                          <input type="checkbox" className="rounded border-gray-300 text-green-600 focus:ring-green-500" />
                          <span className="ml-2 text-sm text-gray-600">{category}</span>
                        </label>
                      ))}
                      <button className="text-sm text-green-600 hover:text-green-700 font-medium">
                        See More +
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side - Products Grid */}
          <div className="lg:col-span-3">
            {/* Sort Bar */}
            <div className="flex items-center justify-between mb-6">
              <h2 id="products-heading" className="text-xl font-semibold text-gray-900">Bestselling Fiction Books</h2>
              <div className="flex items-center space-x-2">
                <span className="text-sm text-gray-600">Sort by:</span>
                <label htmlFor="sort" className="sr-only">Sort products</label>
                <select id="sort" className="border border-gray-300 rounded-md px-3 py-1 text-sm" aria-label="Sort products">
                  <option>Relevance</option>
                  <option>Price: Low to High</option>
                  <option>Price: High to Low</option>
                  <option>Newest First</option>
                </select>
              </div>
            </div>

            {/* Products Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6" role="list" aria-label="Products">
              {displayProducts.map((product, index) => (
                <article
                  key={product._id || product.source_id || index}
                  className="bg-white rounded-lg shadow-md hover:shadow-lg transition-all duration-300 group relative focus-within:ring-2 focus-within:ring-green-500"
                  role="listitem"
                  aria-labelledby={`product-title-${index}`}
                >
                  {/* Bookmark Icon */}
                  <button className="absolute top-2 right-2 z-10 p-1 bg-white rounded-full shadow-sm opacity-0 group-hover:opacity-100 transition-opacity" aria-label="Save to wishlist">
                    <span className="text-gray-400 hover:text-red-500">🔖</span>
                  </button>

                  {/* Product Image */}
                  <div className="aspect-w-3 aspect-h-4 rounded-t-lg overflow-hidden">
                    {product.image_url ? (
                      <img
                        src={product.image_url}
                        alt={product.title}
                        className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                        onError={(e) => {
                          e.target.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZjNmNGY2Ii8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmFtaWx5PSJBcmlhbCwgc2Fucy1zZXJpZiIgZm9udC1zaXplPSIxNCIgZmlsbD0iIzZiNzI4MCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZHk9Ii4zZW0iPk5vIEltYWdlPC90ZXh0Pjwvc3ZnPg==';
                        }}
                      />
                    ) : (
                      <div className="w-full h-64 bg-gradient-to-br from-blue-100 to-green-100 flex items-center justify-center">
                        <span className="text-6xl">📚</span>
                      </div>
                    )}
                  </div>

                  {/* Product Info */}
                  <div className="p-4">
                    <h3 id={`product-title-${index}`} className="text-lg font-semibold text-gray-900 mb-2 group-hover:text-green-600 transition-colors line-clamp-2">
                      {product.title}
                    </h3>
                    
                    {product.author && (
                      <p className="text-sm text-gray-600 mb-2 line-clamp-1">
                        {product.author}
                      </p>
                    )}

                    {product.badge && (
                      <div className="bg-yellow-100 text-yellow-800 text-xs font-medium px-2 py-1 rounded mb-2">
                        {product.badge}
                      </div>
                    )}

                    {product.subtext && (
                      <p className="text-xs text-gray-500 mb-2">{product.subtext}</p>
                    )}

                    {product.review && (
                      <p className="text-xs text-gray-600 italic mb-2">"{product.review}"</p>
                    )}
                    
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-lg font-bold text-green-600">
                        £{product.price?.toFixed(2) || '3.90'}
                      </span>
                    </div>

                    <div className="bg-green-100 text-green-800 text-xs font-medium px-2 py-1 rounded mb-3 text-center">
                      Buy 3 Get Another Free
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      <button className="w-full bg-yellow-400 hover:bg-yellow-500 text-gray-900 font-semibold py-2 px-4 rounded-md transition-colors">
                        Add To Basket
                      </button>
                      <button
                        onClick={() => handleProductClick(product)}
                        className="px-3 py-2 text-sm border border-gray-300 rounded-md hover:bg-gray-50"
                        aria-label={`View details for ${product.title}`}
                      >
                        Details
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {/* Pagination */}
            {renderPagination()}
          </div>
        </div>
      </main>
    </div>
  );
};

export default Products;
