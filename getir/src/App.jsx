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
import AboutUs from './components/AboutUs'
import Contact from './components/Contact'
import Cart from './components/Cart'


export default function App() {
  const [loginModalOpen , setLoginModalOpen] = useState(false); // modalın varsayılan değeri
  const [isLoggedIn , setIsLoggedIn] = useState(false); // giriş yapıldı bilgisi varsayılan false

  const [view, setView] = useState("home")
  const [selectedProduct, setSelectedProduct] = useState(null)
  const [selectedCategory, setSelectedCategory] = useState("all") // ürünler sayfasına hangi kategori aktif açılacak
  const [cart, setCart] = useState([]) // sepetteki ürünler: { ...product, quantity } şeklinde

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

// sepete ürün ekleme: ürün zaten sepette varsa quantity'sini 1 artır, yoksa yeni satır olarak ekle
const handleAddToCart = (product) => {
  setCart((prevCart) => {
    const existingItem = prevCart.find((item) => item.id === product.id);

    if (existingItem) {
      return prevCart.map((item) =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      );
    }

    return [...prevCart, { ...product, quantity: 1 }];
  });
};

// sepetten ürünü tamamen kaldır (çöp kutusu ikonu)
const handleRemoveFromCart = (productId) => {
  setCart((prevCart) => prevCart.filter((item) => item.id !== productId));
};

// +/- butonları: quantity'yi delta kadar değiştir, 1'in altına düşürme
const handleUpdateQuantity = (productId, delta) => {
  setCart((prevCart) =>
    prevCart.map((item) =>
      item.id === productId
        ? { ...item, quantity: Math.max(1, item.quantity + delta) }
        : item
    )
  );
};

// sepeti tamamen boşalt
const handleClearCart = () => {
  setCart([]);
};


  return (
    <div className="min-h-screen">
      <Navbar 
        onLoginClick={() => setLoginModalOpen(true)}
        setView = {setView}
        isLoggedIn = {isLoggedIn}
        onLogoutClick = {handleLogout}
        view = {view}
        cartCount = {cart.reduce((sum, item) => sum + item.quantity, 0)}
        onCartClick = {() => setView('cart')}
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
      {view === 'products' && <ProductsPage onProductClick={handleProductClick} initialCategory={selectedCategory} onAddToCart={handleAddToCart} />}

      <LoginModal
      isOpen={loginModalOpen}
      onClose={()=> setLoginModalOpen(false)}
      onLogin = {handleLogin}
      />
      {view === 'product-detail' && (
        <ProductDetail 
        product={selectedProduct}
        onBack = {()=> setView('products')}
        onAddToCart = {handleAddToCart}
        />
      )}
      {/* Hakkımızda sayfası: Navbar'daki link tıklanınca view 'about' olur */}
      {view === 'about' && <AboutUs />}

      {/* İletişim sayfası: Navbar'daki link tıklanınca view 'contact' olur */}
      {view === 'contact' && <Contact />}

      {/* Sepet sayfası: Navbar'daki sepet ikonuna tıklanınca view 'cart' olur */}
      {view === 'cart' && (
        <Cart
        cart={cart}
        onRemove={handleRemoveFromCart}
        onUpdateQuantity={handleUpdateQuantity}
        onClearCart={handleClearCart}
        onBack={() => setView('products')}
        />
      )}

      <Footer />
    </div>
  )
}
