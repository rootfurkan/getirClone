// product: App.jsx'ten gelen seçili ürün objesi
// onBack: "Geri Dön" butonuna tıklanınca çalışır, ürünler sayfasına döner
export default function ProductDetail({ product, onBack, onAddToCart }) {
  // product null ise hiçbir şey render etme (güvenlik önlemi)
  if (!product) return null;

  return (
    <div className="detail-page">
      <div className="detail-container">

        {/* Geri dön butonu — tıklayınca onBack() ile view 'products' olur */}
        <button className="detail-back-button" onClick={onBack}>
          ← Ürünlere Dön
        </button>

        <div className="detail-card">
          {/* Sol: ürün görseli */}
          <div className="detail-image-box">
            <img src={product.image} alt={product.title} className="detail-image" />
          </div>

          {/* Sağ: ürün bilgileri */}
          <div className="detail-info">
            {/* Kategori etiketi */}
            <span className="detail-category">{product.category}</span>

            {/* Ürün adı */}
            <h1 className="detail-title">{product.title}</h1>

            {/* Miktar bilgisi */}
            <p className="detail-unit">{product.unit}</p>

            {/* Ürün açıklaması */}
            <p className="detail-description">{product.description}</p>

            <div className="detail-footer">
              {/* Fiyat — toFixed(2) ile her zaman iki ondalık basamak gösterir */}
              <span className="detail-price">{product.price.toFixed(2)} ₺</span>

              {/* Sepete ekle butonu */}
              <button className="detail-add-button" onClick={() => onAddToCart(product)}>
                Sepete Ekle
              </button>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
