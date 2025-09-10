import React from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import ProductPage from './pages/ProductPage';
import CustomersPage from './pages/CustomersPage';
import SolutionsPage from './pages/SolutionsPage';
import ResourcesPage from './pages/ResourcesPage';
import PricingPage from './pages/PricingPage';
import SignInPage from './pages/SignInPage';
import BookADemoPage from './pages/BookADemoPage';


const App: React.FC = () => {
  const location = useLocation();
  const noHeaderFooterRoutes = ['/signin', '/book-a-demo'];
  const showHeaderFooter = !noHeaderFooterRoutes.includes(location.pathname);

  const getBackgroundClass = () => {
    if (location.pathname === '/signin') {
      return "bg-[#111118]";
    }
    return "bg-[#04040F]";
  };

  return (
    <div className={`${getBackgroundClass()} text-gray-200 font-sans overflow-x-hidden min-h-screen`}>
      {showHeaderFooter && (
        <div className="absolute top-0 left-0 w-full h-full z-0">
          <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-purple-900/30 rounded-full blur-[150px]"></div>
          <div className="absolute top-[20%] right-[-10%] w-[40%] h-[40%] bg-pink-900/20 rounded-full blur-[150px]"></div>
          <div className="absolute top-[60%] left-[10%] w-[30%] h-[30%] bg-blue-900/20 rounded-full blur-[120px]"></div>
        </div>
      )}
      
      <div className="relative z-10">
        {showHeaderFooter && <Header />}
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/product" element={<ProductPage />} />
          <Route path="/customers" element={<CustomersPage />} />
          <Route path="/solutions" element={<SolutionsPage />} />
          <Route path="/resources" element={<ResourcesPage />} />
          <Route path="/pricing" element={<PricingPage />} />
          <Route path="/signin" element={<SignInPage />} />
          <Route path="/book-a-demo" element={<BookADemoPage />} />
        </Routes>
        {showHeaderFooter && <Footer />}
      </div>
    </div>
  );
};

export default App;