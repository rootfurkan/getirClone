const footerCategories = [
  "Su & İçecek",
  "Atıştırmalık",
  "Süt Ürünleri",
  "Meyve & Sebze",
  "Kahvaltılık",
];

const quickLinks = [
  "Anasayfa",
  "Ürünler",
  "Hakkımızda",
  "İletişim",
];

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-top">
          <div className="footer-brand">
            <a href="/" className="footer-logo">
              getir
            </a>

            <p className="footer-description">
              Getir klonu ile ihtiyacın olan ürünleri dakikalar içinde kapına
              getiren modern ve hızlı alışveriş deneyimi.
            </p>
          </div>

          <div className="footer-column">
            <h3 className="footer-title">Kategoriler</h3>

            <ul className="footer-list">
              {footerCategories.map((category) => (
                <li key={category}>
                  <a href="#" className="footer-link">
                    {category}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-column">
            <h3 className="footer-title">Hızlı Menü</h3>

            <ul className="footer-list">
              {quickLinks.map((link) => (
                <li key={link}>
                  <a href="#" className="footer-link">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="footer-copy">
            © 2025 Getir Clone. Powered by <span>Softito</span>
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;