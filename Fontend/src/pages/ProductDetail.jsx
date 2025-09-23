import React, { useState, useEffect } from 'react';
import { productDetailAPI } from '../services/api';
import Header from '../components/Header';

const ProductDetail = ({ productId, onNavigate, onBack }) => {
  const [productDetail, setProductDetail] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [rating, setRating] = useState(null);
  const [loading, setLoading] = useState(true);
  const [scraping, setScraping] = useState(false);
  const [error, setError] = useState(null);
  const [activeTab, setActiveTab] = useState('description');

  useEffect(() => {
    if (productId) {
      fetchProductDetails();
    }
  }, [productId]);

  const fetchProductDetails = async () => {
    try {
      setLoading(true);
      setError(null);

      // Fetch product details and reviews
      const [detailResponse, ratingResponse] = await Promise.all([
        productDetailAPI.getProductDetail(productId),
        productDetailAPI.getRating(productId)
      ]);

      if (detailResponse.data.success) {
        setProductDetail(detailResponse.data.productDetail);
        setReviews(detailResponse.data.reviews || []);
      }

      if (ratingResponse.data.success) {
        setRating(ratingResponse.data.rating);
      }

    } catch (err) {
      console.error('Error fetching product details:', err);
      setError('Failed to load product details');
    } finally {
      setLoading(false);
    }
  };

  const handleScrapeDetails = async () => {
    try {
      setScraping(true);
      const response = await productDetailAPI.scrapeProductDetail(productId);
      
      if (response.data.success) {
        setProductDetail(response.data.productDetail);
        setReviews(response.data.reviews || []);
        
        // Refresh rating
        const ratingResponse = await productDetailAPI.getRating(productId);
        if (ratingResponse.data.success) {
          setRating(ratingResponse.data.rating);
        }
      }
    } catch (err) {
      console.error('Error scraping product details:', err);
      setError('Failed to scrape product details');
    } finally {
      setScraping(false);
    }
  };

  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 0; i < fullStars; i++) {
      stars.push(<span key={i} className="text-yellow-400">★</span>);
    }

    if (hasHalfStar) {
      stars.push(<span key="half" className="text-yellow-400">☆</span>);
    }

    const emptyStars = 5 - Math.ceil(rating);
    for (let i = 0; i < emptyStars; i++) {
      stars.push(<span key={`empty-${i}`} className="text-gray-300">☆</span>);
    }

    return stars;
  };

  const renderRatingDistribution = () => {
    if (!rating || !rating.distribution) return null;

    const total = rating.total;
    return (
      <div className="space-y-2">
        {[5, 4, 3, 2, 1].map((star) => (
          <div key={star} className="flex items-center">
            <span className="w-8 text-sm">{star}★</span>
            <div className="flex-1 mx-2 bg-gray-200 rounded-full h-2">
              <div 
                className="bg-yellow-400 h-2 rounded-full" 
                style={{ width: `${total > 0 ? (rating.distribution[star] / total) * 100 : 0}%` }}
              ></div>
            </div>
            <span className="w-8 text-sm text-gray-600">{rating.distribution[star]}</span>
          </div>
        ))}
      </div>
    );
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-white">
        <Header onNavigate={onNavigate} />
        <div className="flex items-center justify-center py-20">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto"></div>
            <p className="mt-4 text-gray-600">Loading product details...</p>
          </div>
        </div>
      </div>
    );
  }

  if (error || !productDetail) {
    return (
      <div className="min-h-screen bg-white">
        <Header onNavigate={onNavigate} />
        <div className="flex items-center justify-center py-20">
          <div className="text-center">
            <div className="text-red-500 text-6xl mb-4">⚠️</div>
            <h2 className="text-2xl font-bold text-gray-800 mb-2">Error</h2>
            <p className="text-gray-600 mb-4">{error || 'Product not found'}</p>
            <div className="space-x-4">
              <button 
                onClick={fetchProductDetails}
                className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition-colors"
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
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <Header onNavigate={onNavigate} />
      
      {/* Breadcrumb */}
      <div className="bg-gray-50 border-b" role="navigation" aria-label="Breadcrumb">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <nav className="flex items-center space-x-2 text-sm">
            <button onClick={onBack} className="text-gray-600 hover:text-gray-900">← Back to Products</button>
            <span className="text-gray-400">/</span>
            <span className="text-gray-900 font-medium">{productDetail.title}</span>
          </nav>
        </div>
      </div>

      {/* Main Content */}
      <main id="main" tabIndex="-1" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8" role="main" aria-labelledby="product-title">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          
          {/* Left Column - Product Images */}
          <div className="space-y-6">
            <div className="aspect-w-1 aspect-h-1 rounded-lg overflow-hidden">
              {productDetail.images && productDetail.images.length > 0 ? (
                <img
                  src={productDetail.images[0]}
                  alt={productDetail.title}
                  className="w-full h-96 object-cover"
                />
              ) : (
                <div className="w-full h-96 bg-gradient-to-br from-blue-100 to-green-100 flex items-center justify-center">
                  <span className="text-8xl">📚</span>
                </div>
              )}
            </div>

            {/* Additional Images */}
            {productDetail.images && productDetail.images.length > 1 && (
              <div className="grid grid-cols-4 gap-4">
                {productDetail.images.slice(1, 5).map((image, index) => (
                  <img
                    key={index}
                    src={image}
                    alt={`${productDetail.title} ${index + 2}`}
                    className="w-full h-20 object-cover rounded-lg"
                  />
                ))}
              </div>
            )}
          </div>

          {/* Right Column - Product Info */}
          <div className="space-y-6">
            {/* Title and Author */}
            <div>
              <h1 id="product-title" className="text-3xl font-bold text-gray-900 mb-2">
                {productDetail.title}
              </h1>
              {productDetail.author && (
                <p className="text-xl text-gray-600 mb-4">by {productDetail.author}</p>
              )}
            </div>

            {/* Rating */}
            {rating && rating.average > 0 && (
              <div className="flex items-center space-x-4">
                <div className="flex items-center">
                  <div className="flex text-2xl">
                    {renderStars(rating.average)}
                  </div>
                  <span className="ml-2 text-lg font-medium">
                    {rating.average} ({rating.total} reviews)
                  </span>
                </div>
              </div>
            )}

            {/* Price */}
            <div className="flex items-center space-x-4">
              <span className="text-3xl font-bold text-green-600">
                £{productDetail.price?.toFixed(2) || '3.99'}
              </span>
              {productDetail.original_price && productDetail.original_price > productDetail.price && (
                <span className="text-xl text-gray-500 line-through">
                  £{productDetail.original_price.toFixed(2)}
                </span>
              )}
            </div>

            {/* Availability */}
            <div className="flex items-center space-x-2">
              <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                productDetail.availability === 'In Stock' 
                  ? 'bg-green-100 text-green-800' 
                  : 'bg-red-100 text-red-800'
              }`}>
                {productDetail.availability}
              </span>
            </div>

            {/* Action Buttons */}
            <div className="space-y-4">
              <button className="w-full bg-yellow-400 hover:bg-yellow-500 text-gray-900 font-semibold py-3 px-6 rounded-lg transition-colors">
                Add To Basket
              </button>
              
              {!productDetail.hasFullDetails && (
                <button 
                  onClick={handleScrapeDetails}
                  disabled={scraping}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors disabled:opacity-50"
                >
                  {scraping ? 'Scraping Details...' : 'Scrape Full Details'}
                </button>
              )}
            </div>

            {/* Product Details */}
            <div className="border-t pt-6">
              <h3 className="text-lg font-semibold mb-4">Product Details</h3>
              <div className="grid grid-cols-2 gap-4 text-sm">
                {productDetail.publisher && (
                  <div>
                    <span className="font-medium text-gray-600">Publisher:</span>
                    <span className="ml-2">{productDetail.publisher}</span>
                  </div>
                )}
                {productDetail.format && (
                  <div>
                    <span className="font-medium text-gray-600">Format:</span>
                    <span className="ml-2">{productDetail.format}</span>
                  </div>
                )}
                {productDetail.language && (
                  <div>
                    <span className="font-medium text-gray-600">Language:</span>
                    <span className="ml-2">{productDetail.language}</span>
                  </div>
                )}
                {productDetail.pages && (
                  <div>
                    <span className="font-medium text-gray-600">Pages:</span>
                    <span className="ml-2">{productDetail.pages}</span>
                  </div>
                )}
                {productDetail.isbn && (
                  <div>
                    <span className="font-medium text-gray-600">ISBN:</span>
                    <span className="ml-2">{productDetail.isbn}</span>
                  </div>
                )}
                {productDetail.condition && (
                  <div>
                    <span className="font-medium text-gray-600">Condition:</span>
                    <span className="ml-2">{productDetail.condition}</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="mt-12">
          <div className="border-b border-gray-200">
            <nav className="-mb-px flex space-x-8" role="tablist" aria-label="Product sections">
              <button
                role="tab"
                aria-selected={activeTab === 'description'}
                aria-controls="tab-description"
                id="tab-description-btn"
                onClick={() => setActiveTab('description')}
                className={`py-2 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'description'
                    ? 'border-green-500 text-green-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
              >
                Description
              </button>
              <button
                role="tab"
                aria-selected={activeTab === 'reviews'}
                aria-controls="tab-reviews"
                id="tab-reviews-btn"
                onClick={() => setActiveTab('reviews')}
                className={`py-2 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'reviews'
                    ? 'border-green-500 text-green-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
              >
                Reviews ({reviews.length})
              </button>
              {rating && (
                <button
                  role="tab"
                  aria-selected={activeTab === 'rating'}
                  aria-controls="tab-rating"
                  id="tab-rating-btn"
                  onClick={() => setActiveTab('rating')}
                  className={`py-2 px-1 border-b-2 font-medium text-sm ${
                    activeTab === 'rating'
                      ? 'border-green-500 text-green-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700'
                  }`}
                >
                  Rating
                </button>
              )}
            </nav>
          </div>

          <div className="py-8">
            {/* Description Tab */}
            {activeTab === 'description' && (
              <div id="tab-description" role="tabpanel" aria-labelledby="tab-description-btn">
                <h3 className="text-lg font-semibold mb-4">Description</h3>
                {productDetail.description ? (
                  <p className="text-gray-600 leading-relaxed">
                    {productDetail.description}
                  </p>
                ) : (
                  <p className="text-gray-500 italic">
                    No description available. Click "Scrape Full Details" to get the complete product description.
                  </p>
                )}
              </div>
            )}

            {/* Reviews Tab */}
            {activeTab === 'reviews' && (
              <div id="tab-reviews" role="tabpanel" aria-labelledby="tab-reviews-btn">
                <h3 className="text-lg font-semibold mb-6">Customer Reviews</h3>
                {reviews.length > 0 ? (
                  <div className="space-y-6">
                    {reviews.map((review, index) => (
                      <div key={index} className="border-b border-gray-200 pb-6">
                        <div className="flex items-start justify-between mb-3">
                          <div>
                            <h4 className="font-medium text-gray-900">{review.author}</h4>
                            <div className="flex items-center mt-1">
                              <div className="flex">
                                {renderStars(review.rating)}
                              </div>
                              {review.verified && (
                                <span className="ml-2 text-xs bg-green-100 text-green-800 px-2 py-1 rounded">
                                  Verified
                                </span>
                              )}
                            </div>
                          </div>
                          <span className="text-sm text-gray-500">{review.date}</span>
                        </div>
                        
                        {review.title && (
                          <h5 className="font-medium text-gray-900 mb-2">{review.title}</h5>
                        )}
                        
                        <p className="text-gray-600 leading-relaxed mb-3">{review.content}</p>
                        
                        {review.helpful > 0 && (
                          <div className="text-sm text-gray-500">
                            {review.helpful} people found this helpful
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-gray-500 italic">No reviews available yet.</p>
                )}
              </div>
            )}

            {/* Rating Tab */}
            {activeTab === 'rating' && rating && (
              <div id="tab-rating" role="tabpanel" aria-labelledby="tab-rating-btn">
                <h3 className="text-lg font-semibold mb-6">Rating Summary</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="text-center">
                    <div className="text-4xl font-bold text-gray-900 mb-2">
                      {rating.average}
                    </div>
                    <div className="flex justify-center text-2xl mb-2">
                      {renderStars(rating.average)}
                    </div>
                    <div className="text-gray-600">
                      Based on {rating.total} reviews
                    </div>
                  </div>
                  
                  <div>
                    <h4 className="font-medium mb-4">Rating Distribution</h4>
                    {renderRatingDistribution()}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default ProductDetail;
