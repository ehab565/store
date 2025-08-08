import './App.css';
import TopHeader from './components/header/top_header';
import BottomHeader from './components/header/bottom_header';
import Home from './page/home/Home';
import ProductData from './page/home/productData';
import Cart from './page/cart/cart';
import Category from './page/category/category';
import SearchResults from './page/search/searchResults';
import ScrollTop from './components/scrollTop';
import { Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AnimatePresence } from 'framer-motion';
import Favorites from './page/favorites/favorites';

function App() {
  return (
    <>
      <header>
        <TopHeader />
        <BottomHeader />
      </header>

      <Toaster
        position="bottom-right"
        toastOptions={{
          style: {
            borderRadius: '8px',
            background: '#e9e9e9',
            padding: '14px'
          }
        }}
      />

      <ScrollTop />

      <AnimatePresence mode="wait">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/search" element={<SearchResults />} />
          <Route path="/favorites" element={<Favorites />} />
          <Route path="/product/:id" element={<ProductData />} />
          <Route path="/category/:category" element={<Category />} />
        </Routes>
      </AnimatePresence>
    </>
  );
}

export default App;
