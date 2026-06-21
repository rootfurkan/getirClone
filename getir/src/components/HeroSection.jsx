import { useEffect, useRef, useState } from "react";
import intlTelInput from "intl-tel-input";

function HeroSection() {
  const phoneInputRef = useRef(null);
  const itiRef = useRef(null);

  const [phone, setPhone] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (!phoneInputRef.current) return;

  itiRef.current = intlTelInput(phoneInputRef.current, {
    initialCountry: "tr",
    separateDialCode: true,
    nationalMode: false,
    autoPlaceholder: "off",
    countrySearch: false,
    preferredCountries: ["tr", "us", "gb", "de", "fr"],
    loadUtils: () => import("intl-tel-input/utils"),
  });

    return () => {
      if (itiRef.current) {
        itiRef.current.destroy();
      }
    };
  }, []);

  const handleSubmit = () => {
    const inputValue = phoneInputRef.current.value.trim();

    if (!inputValue) {
      setError("Lütfen telefon numaranı gir.");
      return;
    }

    if (itiRef.current && !itiRef.current.isValidNumber()) {
      setError("Lütfen geçerli bir telefon numarası gir.");
      return;
    }

    setError("");

    const fullPhoneNumber = itiRef.current.getNumber();
    console.log("Seçilen telefon:", fullPhoneNumber);
  };

  return (
    <section className="hero">
      <div className="hero-container">
        <div className="hero-left">
          <img
            src="https://getir.com/_next/static/images/bimutluluk-2badf048da0f009d183d311fa89734bf.svg"
            alt="Getir bi mutluluk"
            className="hero-logo"
          />

          <h1 className="hero-title">
            Dakikalar içinde kapında
          </h1>
        </div>

        <div className="hero-card">
          <h2 className="hero-card-title">
            Giriş yap veya kayıt ol
          </h2>

          <div className={`phone-input-wrapper ${error ? "error" : ""}`}>
            <input
              ref={phoneInputRef}
              type="tel"
              value={phone}
              onChange={(event) => setPhone(event.target.value)}
              placeholder="Telefon Numarası"
              className="phone-input"
            />

            {error && <span className="error-icon">!</span>}
          </div>

          {error && (
            <p className="error-text">
              {error}
            </p>
          )}

          <button
            type="button"
            onClick={handleSubmit}
            className="hero-submit-button"
          >
            Telefon numarası ile devam et
          </button>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;