import React, { useState, useEffect } from 'react';
import { navigationAPI } from '../services/api';
import Header from '../components/Header';

const Home = ({ onNavigate }) => {
  const [navigationItems, setNavigationItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchNavigation();
  }, []);

  const fetchNavigation = async () => {
    try {
      setLoading(true);
      const response = await navigationAPI.getNavigation();
      setNavigationItems(response.data);
      setError(null);
    } catch (err) {
      console.error('Error fetching navigation:', err);
      console.log('Using static navigation data');
      // Use static data instead of showing error
      setNavigationItems([]);
      setError(null); // Don't show error, use static data
    } finally {
      setLoading(false);
    }
  };

  const handleNavigationClick = (item) => {
    if (onNavigate) {
      onNavigate('categories', { navId: item._id, navTitle: item.title });
    }
  };

  // Static navigation items that match World of Books
  const staticNavigationItems = [
    { title: 'Our Latest Deals', icon: '🔥', description: 'Special offers and discounts' },
    { title: 'Buy 3, Get Another Free*', icon: '🎁', description: 'Multi-buy offers' },
    { title: 'Books under £4', icon: '💰', description: 'Budget-friendly books' },
    { title: 'Special Features', icon: '⭐', description: 'Curated collections' },
    { title: 'International Booker Prize', icon: '🏆', description: 'Award-winning literature' },
    { title: 'Brand-New Releases', icon: '🆕', description: 'Latest book releases' },
    { title: 'British Book Awards Winners', icon: '🇬🇧', description: 'UK literary awards' },
    { title: 'Sustainable Story Award', icon: '🌱', description: 'Eco-conscious reading' },
    { title: 'Trending Books', icon: '📈', description: 'Popular reads right now' },
    { title: 'LGBTQ+ Shelf', icon: '🏳️‍🌈', description: 'Diverse voices and stories' },
    { title: 'Celebrate Black Authors', icon: '✊', description: 'Black literary excellence' },
    { title: 'Read our Impact Report!', icon: '📊', description: 'Our sustainability efforts' },
  ];

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header onNavigate={onNavigate} />
        <div className="flex items-center justify-center py-20">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto"></div>
            <p className="mt-4 text-gray-600">Loading navigation...</p>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header onNavigate={onNavigate} />
        <div className="flex items-center justify-center py-20">
          <div className="text-center">
            <div className="text-red-500 text-6xl mb-4">⚠️</div>
            <h2 className="text-2xl font-bold text-gray-800 mb-2">Error</h2>
            <p className="text-gray-600 mb-4">{error}</p>
            <button 
              onClick={fetchNavigation}
              className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition-colors"
            >
              Try Again
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <Header onNavigate={onNavigate} />
      
      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">
            Welcome to World of Books
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Whether you're looking for the next big thing in popular fiction and scouring top 10 best-seller lists for your next big read, or feeling ripe and ready to devour a long-loved classic, you can search through thousands of cheap books right here.
          </p>
        </div>

        {/* Navigation Grid - Matching World of Books layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {staticNavigationItems.map((item, index) => (
            <div
              key={index}
              onClick={() => handleNavigationClick(item)}
              className="bg-white rounded-lg shadow-md hover:shadow-lg transition-all duration-300 cursor-pointer group border border-gray-100"
            >
              <div className="p-8 text-center">
                <div className="text-4xl mb-4">{item.icon}</div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3 group-hover:text-green-600 transition-colors">
                  {item.title}
                </h3>
                <p className="text-sm text-gray-500 mb-4">
                  {item.description}
                </p>
                <div className="text-green-600 text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                  Click to explore →
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Section */}
        <div className="mt-20 text-center">
          <div className="bg-gray-50 rounded-lg p-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              The feel-good place to buy and sell books online!
            </h3>
            <p className="text-gray-600 mb-6 max-w-4xl mx-auto">
              At World of Books, you'll find the largest range of second-hand books online - from bestsellers and classics to rare finds and everything in between. With millions of used books at great prices, it's easy to read more for less. Every preloved book you buy saves money and reduces waste, giving great stories a second life.
            </p>
            <p className="text-gray-600 max-w-4xl mx-auto">
              Want to pass your books on? <strong>Sell your old books through World of Books - Sell Your Books</strong> and earn cash while keeping books in circulation. Shop smarter with incredible value, endless choice, and a more sustainable way to read - only at World of Books.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Home;
