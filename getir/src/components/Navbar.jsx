import { useState } from "react";

export default function Navbar({onLoginClick ,isLoggedIn, onLogoutClick, setView}) {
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
          <span>Hakkımızda</span>
          <span>İletişim</span>
        </div>

        <div className="header-actions">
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
