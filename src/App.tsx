import {Route, Routes} from 'react-router'
import React from 'react';
import Home from './pages/Home';
import ProductPage from './pages/ProductPage';
import NotFound from './pages/NotFound';

const App: React.FC = () => {
  return (
    <>
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/products/:id" element={<ProductPage />} />
      <Route path="*" element={<NotFound />} />
      <Route path ="/category/:categoryName" element={<Home />} />
    </Routes>
    </>
  );
};

export default App;
