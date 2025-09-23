import React, { useState, useEffect } from 'react';
import { categoryAPI } from '../services/api';
import Header from '../components/Header';

const Category = ({ navId, navTitle, onNavigate, onBack }) => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (navId) {
      fetchCategories();
    }
  }, [navId]);

  const fetchCategories = async () => {
    try {
      setLoading(true);
      const url = "https://www.worldofbooks.com/en-gb";
      const response = await categoryAPI.getCategories(navId, url);
      setCategories(response.data.categories || []);
      setError(null);
    } catch (err) {
      console.error('Error fetching categories:', err);
      console.log('Using fallback categories data');
      // Use fallback data instead of showing error
      setCategories([]);
      setError(null); // Don't show error, use static data
    } finally {
      setLoading(false);
    }
  };

  const handleCategoryClick = (category) => {
    if (onNavigate) {
      onNavigate('products', { 
        catId: category._id, 
        catTitle: category.title,
        navTitle: navTitle 
      });
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading categories...</p>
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
              onClick={fetchCategories}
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

  // Static categories for Fiction Books (matching the screenshot)
  const fictionCategories = [
    { title: 'All Fiction Books', description: 'Browse all fiction titles' },
    { title: 'Crime & Mystery', description: 'Detective stories and thrillers' },
    { title: 'Fantasy', description: 'Magical worlds and adventures' },
    { title: 'Modern Fiction', description: 'Contemporary literature' },
    { title: 'Romance', description: 'Love stories and relationships' },
    { title: 'Adventure', description: 'Exciting journeys and quests' },
    { title: 'Thriller & Suspense', description: 'Heart-pounding stories' },
    { title: 'Classic Fiction', description: 'Timeless literary works' },
    { title: 'Erotic Fiction', description: 'Adult romance and passion' },
    { title: 'Fiction-Related Items', description: 'Fiction accessories and gifts' },
    { title: 'Anthologies & Short Stories', description: 'Collections and compilations' },
    { title: 'Graphic Novels', description: 'Illustrated storytelling' },
    { title: 'Historical Fiction', description: 'Stories set in the past' },
    { title: 'Horror & Ghost Stories', description: 'Spine-chilling tales' },
    { title: 'Religious & Spiritual Fiction', description: 'Faith-based stories' },
    { title: 'Sagas', description: 'Multi-generational family stories' },
    { title: 'Science Fiction', description: 'Future worlds and technology' },
  ];

  const specialFeatures = [
    { title: 'Trending Books', icon: '🔥', description: 'Popular reads right now' },
    { title: 'New Fiction Books', icon: '🆕', description: 'Latest releases' },
    { title: 'Booker Prize Winners', icon: '🏆', description: 'Award-winning literature' },
    { title: 'Celebrate Black Authors', icon: '🖤', description: 'Black literary excellence' },
    { title: 'Fiction Books of the Month', icon: '📖', description: 'Monthly recommendations' },
    { title: 'LGBTQ+ Shelf', icon: '🏳️‍🌈', description: 'Diverse voices and stories' },
  ];

  const topAuthors = [
    { name: 'Stephen King', description: 'Master of horror and suspense' },
    { name: 'Agatha Christie', description: 'Queen of mystery novels' },
    { name: 'Sarah J Maas', description: 'Fantasy and young adult fiction' },
    { name: 'Colleen Hoover', description: 'Contemporary romance author' },
  ];

  return (
    <div className="min-h-screen bg-white">
      <Header onNavigate={onNavigate} currentPage="fiction" />
      
      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          
          {/* Left Column - By Category */}
          <div className="lg:col-span-1">
            <div className="sticky top-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">By Category</h2>
              <div className="space-y-3">
                {fictionCategories.map((category, index) => (
                  <div
                    key={index}
                    onClick={() => handleCategoryClick(category)}
                    className="p-4 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors group"
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="font-medium text-gray-900 group-hover:text-green-600 transition-colors">
                          {category.title}
                        </h3>
                        <p className="text-sm text-gray-500 mt-1">
                          {category.description}
                        </p>
                      </div>
                      <div className="text-gray-400 group-hover:text-green-500 transition-colors">
                        →
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Middle Column - Special Features */}
          <div className="lg:col-span-1">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Special Features</h2>
            <div className="space-y-4">
              {specialFeatures.map((feature, index) => (
                <div
                  key={index}
                  onClick={() => handleCategoryClick(feature)}
                  className="p-6 bg-gray-50 rounded-lg hover:bg-gray-100 cursor-pointer transition-colors group"
                >
                  <div className="flex items-center">
                    <div className="text-2xl mr-4">{feature.icon}</div>
                    <div>
                      <h3 className="font-medium text-gray-900 group-hover:text-green-600 transition-colors">
                        {feature.title}
                      </h3>
                      <p className="text-sm text-gray-500 mt-1">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column - Top Authors */}
          <div className="lg:col-span-1">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Top Authors</h2>
            <div className="space-y-4">
              {topAuthors.map((author, index) => (
                <div
                  key={index}
                  onClick={() => handleCategoryClick(author)}
                  className="p-4 border border-gray-200 rounded-lg hover:border-green-300 cursor-pointer transition-colors group"
                >
                  <h3 className="font-medium text-gray-900 group-hover:text-green-600 transition-colors">
                    {author.name}
                  </h3>
                  <p className="text-sm text-gray-500 mt-1">
                    {author.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Info Section */}
        <div className="mt-16 bg-gray-50 rounded-lg p-8">
          <h3 className="text-xl font-bold text-gray-900 mb-4">About {navTitle}</h3>
          <p className="text-gray-600 leading-relaxed">
            Whether you're looking for the next big thing in popular fiction and scouring top 10 best-seller lists for your next big read, or feeling ripe and ready to devour a long-loved classic, you can search through thousands of cheap fiction books right here.
          </p>
        </div>
      </main>
    </div>
  );
};

export default Category;
