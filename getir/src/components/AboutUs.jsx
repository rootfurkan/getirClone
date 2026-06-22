import { ABOUT_DATA } from "../data/products";

// Hakkımızda sayfası — App.jsx'te view === 'about' olduğunda gösterilir
function AboutUs() {
  return (
    <section className="about">
      <div className="about-container">
        <span className="about-subtitle">{ABOUT_DATA.subtitle}</span>
        <h1 className="about-title">{ABOUT_DATA.title}</h1>

        <p className="about-text">{ABOUT_DATA.text1}</p>
        <p className="about-text">{ABOUT_DATA.text2}</p>

        {/* Değerler kartları: ABOUT_DATA.values dizisindeki her obje için bir kart */}
        <div className="about-values-grid">
          {ABOUT_DATA.values.map((value) => (
            <div key={value.title} className="value-card">
              <h3 className="value-title">{value.title}</h3>
              <p className="value-desc">{value.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default AboutUs;