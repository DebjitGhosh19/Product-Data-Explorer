import React, { useState } from 'react';
import Home from './pages/Home';
import Category from './pages/Category';
import Products from './pages/Products';
import ProductDetail from './pages/ProductDetail';

const App = () => {
  const [currentPage, setCurrentPage] = useState('home');
  const [pageData, setPageData] = useState({});

  const navigateTo = (page, data = {}) => {
    setCurrentPage(page);
    setPageData(data);
    // Scroll to top when navigating
    window.scrollTo({ top: 0, behavior: 'smooth' });
    // Move focus to main content after render
    setTimeout(() => {
      const main = document.getElementById('main');
      if (main) main.focus();
    }, 0);
  };

  const goBack = () => {
    switch (currentPage) {
      case 'categories':
        setCurrentPage('home');
        setPageData({});
        break;
      case 'products':
        setCurrentPage('categories');
        setPageData({
          navId: pageData.navId,
          navTitle: pageData.navTitle
        });
        break;
      case 'product-detail':
        setCurrentPage('products');
        setPageData({
          catId: pageData.catId,
          catTitle: pageData.catTitle,
          navTitle: pageData.navTitle
        });
        break;
      default:
        setCurrentPage('home');
        setPageData({});
    }
  };

  const renderCurrentPage = () => {
    switch (currentPage) {
      case 'home':
        return <Home onNavigate={navigateTo} />;
      case 'categories':
        return (
          <Category
            navId={pageData.navId}
            navTitle={pageData.navTitle}
            onNavigate={navigateTo}
            onBack={goBack}
          />
        );
      case 'products':
        return (
          <Products
            catId={pageData.catId}
            catTitle={pageData.catTitle}
            navTitle={pageData.navTitle}
            onNavigate={navigateTo}
            onBack={goBack}
          />
        );
      case 'product-detail':
        return (
          <ProductDetail
            productId={pageData.productId}
            onNavigate={navigateTo}
            onBack={goBack}
          />
        );
      default:
        return <Home onNavigate={navigateTo} />;
    }
  };

  return (
    <div className="App">
      {renderCurrentPage()}
    </div>
  );
};

export default App;
