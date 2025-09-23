import React from 'react';

const Header = ({ onNavigate, currentPage }) => {
  const navigationItems = [
    { name: 'Fiction Books', href: '#', active: currentPage === 'fiction' },
    { name: 'Non-Fiction Books', href: '#', active: currentPage === 'non-fiction' },
    { name: 'Children\'s Books', href: '#', active: currentPage === 'children' },
    { name: 'Rare Books', href: '#', active: currentPage === 'rare' },
    { name: 'Music', href: '#', active: currentPage === 'music' },
    { name: 'DVD & Blu-Ray', href: '#', active: currentPage === 'dvd' },
    { name: 'Video Games', href: '#', active: currentPage === 'games' },
    { name: 'Sell Your Books', href: '#', active: currentPage === 'sell' },
  ];

  return (
    <>
      {/* Skip to content link */}
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:bg-white focus:text-blue-700 focus:px-4 focus:py-2 focus:rounded focus:shadow"
      >
        Skip to main content
      </a>
      {/* Sale Banner */}
      <div className="bg-green-600 text-white py-2 px-4 text-center text-sm">
        <span className="font-semibold">Autumn Sale | Books for just £3! </span>
        <button className="ml-2 bg-white text-green-600 px-3 py-1 rounded text-xs font-semibold hover:bg-gray-100">
          SHOP NOW
        </button>
      </div>

      {/* Main Header */}
      <header className="bg-white shadow-sm border-b" role="banner">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between py-4">
            {/* Logo */}
            <div className="flex items-center">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                  <span className="text-white text-lg">🌍</span>
                </div>
                <span className="text-xl font-bold text-gray-900">World of Books</span>
              </div>
            </div>

            {/* Search Bar */}
            <div className="flex-1 max-w-2xl mx-8">
              <div className="relative" role="search">
                <label htmlFor="site-search" className="sr-only">Search books</label>
                <input
                  id="site-search"
                  type="text"
                  placeholder="Search by title, author or ISBN"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                />
                <button type="button" aria-label="Search"
                  className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-green-600 text-white px-4 py-1 rounded-md text-sm font-semibold hover:bg-green-700">
                  Search
                </button>
              </div>
            </div>

            {/* Right Menu */}
            <div className="flex items-center space-x-6">
              <a href="#" className="text-gray-600 hover:text-gray-900 text-sm">Help</a>
              <a href="#" className="text-gray-600 hover:text-gray-900 text-sm">Account</a>
              <a href="#" className="text-gray-600 hover:text-gray-900 text-sm flex items-center">
                <span className="mr-1">❤️</span> Wishlist
              </a>
              <a href="#" className="text-gray-600 hover:text-gray-900 text-sm flex items-center">
                <span className="mr-1">🛒</span> Basket
              </a>
            </div>
          </div>
        </div>
      </header>

      {/* Main Navigation */}
      <nav className="bg-white border-b border-gray-200" role="navigation" aria-label="Primary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex space-x-8">
            {navigationItems.map((item, index) => (
              <button
                key={index}
                onClick={() => onNavigate && onNavigate('categories', { navId: `nav-${index}`, navTitle: item.name })}
                className={`py-4 px-1 border-b-2 font-medium text-sm ${
                  item.active
                    ? 'border-green-500 text-green-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
                aria-current={item.active ? 'page' : undefined}
                aria-label={`View ${item.name}`}
              >
                {item.name}
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* Trust Indicators */}
      <div className="bg-gray-50 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <div className="flex items-center justify-center space-x-8 text-sm text-gray-600">
            <div className="flex items-center">
              <span className="mr-2">🚚</span>
              Free delivery over £5
            </div>
            <div className="flex items-center">
              <span className="mr-2">⭐</span>
              <span className="text-green-600 font-semibold">Trustpilot</span>
            </div>
            <div className="flex items-center">
              <span className="mr-2">🌱</span>
              OVER 100 MILLION BOOKS REHOMED
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Header;
