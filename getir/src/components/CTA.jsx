function CTA() {
  return (
    <section className="cta">
      <div className="cta-content">
        <div className="cta-left">
          <h2 className="cta-title">Getir'i indir!</h2>

          <p className="cta-description">
            İstediğiniz ürünleri dakikalar içinde kapınıza getirelim.
          </p>

          <div className="cta-stores">
            <a href="#" className="store-link" aria-label="App Store'dan indir">
              <img
                src="https://getir.com/_next/static/images/appstore-tr-0f6d6e58ffb8114cf1f79b90fa7ebbd2.svg"
                alt="App Store'dan indirin"
                className="store-image"
              />
            </a>

            <a href="#" className="store-link" aria-label="Google Play'den alın">
              <img
                src="https://getir.com/_next/static/images/googleplay-tr-4d6531addad368f57a2404497f92ed4c.svg"
                alt="Google Play'den alın"
                className="store-image"
              />
            </a>
          </div>
        </div>

        <div className="cta-right">
          <img
            src="https://cdn.getir.com/getirweb-images/common/landing/phoneLanding.png"
            alt="Getir mobil uygulama"
            className="cta-phone"
          />
        </div>
      </div>
    </section>
  );
}

export default CTA;