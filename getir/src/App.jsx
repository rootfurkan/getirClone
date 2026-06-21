import React, { useState } from 'react'
import Navbar from './components/Navbar'
import HeroSection from './components/HeroSection'
import Categories from './components/CategoriesSection'
import CTA from './components/CTA'
import Features from './components/Features'
import Footer from './components/Footer'
import LoginModal from './components/LoginModal'
import ProductsPage from './components/ProductsPage'
import ProductDetail from './components/ProductDetail'


export default function App() {
  const [loginModalOpen , setLoginModalOpen] = useState(false); // modalın varsayılan değeri
  const [isLoggedIn , setIsLoggedIn] = useState(false); // giriş yapıldı bilgisi varsayılan false

  const [view, setView] = useState("home")
  const [selectedProduct, setSelectedProduct] = useState(null)
  const [selectedCategory, setSelectedCategory] = useState("all") // ürünler sayfasına hangi kategori aktif açılacak

  const handleLogin = (email, password) => {
  if (email === 'kullanici@softito.com' && password === '12345') {
    setIsLoggedIn(true); //loggedin stateinin değerini falseden true ye çevirir
    setLoginModalOpen(false); // modalın açılma stateninin değerini false çevirir
    return true;
  } else {
    return false;
  }
};
// anasayfadan kategori tıklanınca o kategoriyi seçip ürünler sayfasına geç
const handleCategoryClick = (categoryName) => {
  setSelectedCategory(categoryName);
  setView('products');
};

//ürün detay
const handleProductClick = (product) => {
  setSelectedProduct(product);
  setView('product-detail');
};

const handleLogout = () => {
  setIsLoggedIn(false); 
};


  return (
    <div className="min-h-screen">
      <Navbar 
        onLoginClick={() => setLoginModalOpen(true)}
        setView = {setView}
        isLoggedIn = {isLoggedIn}
        onLogoutClick = {handleLogout}
      />
      {view === 'home' && (
        <>
          <HeroSection />
          <Categories onCategoryClick={handleCategoryClick} />
          <CTA />
          <Features />
        </>
      )}
      {/* ProductsPage'e onProductClick propu verdim karta tıklayınca hangi ürün seçildi bilgisi appe gelir */}
      {/* initialCategory: anasayfadan tıklanan kategori ProductsPage'e gönderilir */}
      {view === 'products' && <ProductsPage onProductClick={handleProductClick} initialCategory={selectedCategory} />}

      <LoginModal
      isOpen={loginModalOpen}
      onClose={()=> setLoginModalOpen(false)}
      onLogin = {handleLogin}
      />
      {view === 'product-detail' && (
        <ProductDetail 
        product={selectedProduct}
        onBack = {()=> setView('products')}
        />
      )}
      <Footer />
    </div>
  )
}
