import { useState } from "react";
import { MOCK_PRODUCTS, MOCK_CATEGORIES } from "../data/products"; // ürün ve kategori verilerini çekiyoruz
import fallbackProducts from "../data/fallbackProducts"; // products.js boşsa yedek liste

// MOCK_PRODUCTS doluysa onu kullan, yoksa fallback listesini kullan
const data = (MOCK_PRODUCTS && MOCK_PRODUCTS.length > 0) ? MOCK_PRODUCTS : fallbackProducts;

// onProductClick: karta tıklanınca App.jsx'teki handleProductClick'i çağırır
// initialCategory: anasayfadan gelen kategori adı; yoksa "all" (tümü) varsayılan
export default function ProductsPage({ onProductClick, initialCategory = "all", onAddToCart }) {
  const [activeCategory, setActiveCategory] = useState(initialCategory); // başlangıç filtresi initialCategory'den gelir

  // activeCategory "all" ise tüm ürünler, değilse sadece o kategoridekiler
  const filtered = activeCategory === "all"
    ? data
    : data.filter((p) => p.category === activeCategory);

  return (
    <div className="products-page">
      <div className="products-container">
        <h1 className="products-title">Ürünler</h1>

        {/* Kategori filtre butonları */}
        <div className="products-filters">
          {/* "Tümü" butonu aktifse filter-btn-active class'ı eklenir */}
          <button
            className={`filter-btn ${activeCategory === "all" ? "filter-btn-active" : ""}`}
            onClick={() => setActiveCategory("all")}
          >
            Tümü
          </button>
          {/* Her kategori için bir filtre butonu oluştur */}
          {MOCK_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              className={`filter-btn ${activeCategory === cat.name ? "filter-btn-active" : ""}`}
              onClick={() => setActiveCategory(cat.name)} // tıklayınca o kategoriye filtrele
            >
              <img src={cat.image} alt={cat.name} className="filter-btn-icon" />
              {cat.name}
            </button>
          ))}
        </div>

        {/* Filtrelenmiş ürün grid'i */}
        <div className="products-grid">
          {filtered.map((product) => (
            // karta tıklanınca onProductClick ile seçili ürünü App.jsx'e ilet
            <div key={product.id} className="product-card" onClick={() => onProductClick(product)}>
              <div className="product-image-box">
                <img src={product.image} alt={product.title} className="product-image" />
              </div>
              <div className="product-info">
                <p className="product-name">{product.title}</p>
                <span className="product-unit">{product.unit}</span> {/* miktar bilgisi */}
              </div>
              <div className="product-footer">
                <span className="product-price">{product.price.toFixed(2)} ₺</span>
                {/* e.stopPropagation: kart tıklamasının (detay açma) tetiklenmesini engeller */}
                <button
                  className="product-add-button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onAddToCart(product);
                  }}
                >
                  + Ekle
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Hiç ürün yoksa boş mesajı göster */}
        {filtered.length === 0 && (
          <p className="products-empty">Bu kategoride ürün bulunamadı.</p>
        )}
      </div>
    </div>
  );
}
