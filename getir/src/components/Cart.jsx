// cart: App.jsx'teki sepet dizisi, her eleman { ...product, quantity }
// onRemove: çöp kutusu ikonuna tıklanınca o ürünü sepetten tamamen kaldırır
// onUpdateQuantity: +/- butonlarına tıklanınca quantity'yi değiştirir
// onClearCart: "Sepeti temizle" linkine tıklanınca tüm sepeti boşaltır
// onBack: "Ürünlere Dön" butonuna tıklanınca view 'products' olur
export default function Cart({ cart, onRemove, onUpdateQuantity, onClearCart, onBack }) {
  // sepet toplamı: her ürünün fiyatı * adedi, hepsi toplanır
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div className="cart-page">
      <div className="cart-container">

        <button className="cart-back-button" onClick={onBack}>
          ← Ürünlere Dön
        </button>

        <div className="cart-header">
          <h1 className="cart-title">Sepetim</h1>

          {/* Sepette ürün varsa "Sepeti temizle" linkini göster */}
          {cart.length > 0 && (
            <span className="cart-clear-link" onClick={onClearCart}>
              🗑 Sepeti temizle
            </span>
          )}
        </div>

        {/* Sepet boşsa bilgi mesajı göster */}
        {cart.length === 0 && (
          <p className="cart-empty">Sepetinizde ürün bulunmuyor.</p>
        )}

        {/* Sepet dolu ise ürün listesi ve toplamı göster */}
        {cart.length > 0 && (
          <>
            <div className="cart-items">
              {cart.map((item) => (
                <div key={item.id} className="cart-item">
                  <img src={item.image} alt={item.title} className="cart-item-image" />

                  <div className="cart-item-info">
                    <p className="cart-item-title">{item.title}</p>
                    <span className="cart-item-unit">{item.unit}</span>
                  </div>

                  <div className="cart-item-controls">
                    <button
                      className="cart-icon-button"
                      onClick={() => onRemove(item.id)}
                      aria-label="Ürünü kaldır"
                    >
                      🗑
                    </button>

                    <button
                      className="cart-quantity-btn"
                      onClick={() => onUpdateQuantity(item.id, -1)}
                      aria-label="Adedi azalt"
                    >
                      −
                    </button>

                    <span className="cart-quantity-value">{item.quantity}</span>

                    <button
                      className="cart-quantity-btn"
                      onClick={() => onUpdateQuantity(item.id, 1)}
                      aria-label="Adedi artır"
                    >
                      +
                    </button>
                  </div>

                  <span className="cart-item-price">
                    {(item.price * item.quantity).toFixed(2)} ₺
                  </span>
                </div>
              ))}
            </div>

            <div className="cart-total-row">
              <span className="cart-total-label">Toplam</span>
              <span className="cart-total-value">{total.toFixed(2)} ₺</span>
            </div>
          </>
        )}

      </div>
    </div>
  );
}