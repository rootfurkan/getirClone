import { useState } from "react";

export default function Navbar({onLoginClick ,isLoggedIn, onLogoutClick, setView, view, cartCount, onCartClick}) {
  const [darkMode, setDarkMode] = useState(false); //varsayılan light mode

  const toggleDarkMode = () => {
    setDarkMode(!darkMode); //eğer dark değilse state güncelle yani mevcut değer neyse tersini alır
    document.documentElement.classList.toggle("dark"); //class a dark ekler
  };

  return (
    <header className="header">
      <div className="header-container">
        <a href="/" className="header-logo">
          getir
        </a>
        <div className="menu-groups">
          <span
          onClick={()=> setView('products')}
          >Ürünler</span>
          <span onClick={() => setView('about')}>Hakkımızda</span>
          <span onClick={() => setView('contact')}>İletişim</span>
        </div>

        <div className="header-actions">
          {/* Sepet ikonu sadece products veya product-detail sayfasındayken görünür */}
          {(view === 'products' || view === 'product-detail') && (
            <button
              type="button"
              onClick={onCartClick}
              className="cart-button"
              aria-label="Sepetim"
            >
              🛒
              {/* Sepette ürün varsa adet rozetini göster */}
              {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
            </button>
          )}
          {isLoggedIn ?
            <button className="login-button"
            onClick={onLogoutClick}
            >
              Çıkış Yap
            </button>
            : 
            <button className="login-button"
            onClick={onLoginClick}
            >
              Giriş Yap
            </button>
          }

          <button
            type="button"
            onClick={toggleDarkMode}
            className="theme-toggle"
            aria-label="Dark mode değiştir"
          >
            <span className="theme-toggle-circle">
              {darkMode ? "🌙" : "☀️"} {/* dark modeyse ay değilse güneş*/}
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
