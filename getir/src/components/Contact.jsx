import { CONTACT_DATA } from "../data/products";

// İletişim sayfası — App.jsx'te view === 'contact' olduğunda gösterilir
function Contact() {
  return (
    <section className="contact">
      <div className="contact-container">
        <span className="contact-subtitle">{CONTACT_DATA.subtitle}</span>
        <h1 className="contact-title">{CONTACT_DATA.title}</h1>
        <p className="contact-text">{CONTACT_DATA.text}</p>

        <div className="contact-info-list">
          <div className="contact-info-row">
            <span className="contact-icon">📞</span>
            <span>{CONTACT_DATA.phone}</span>
          </div>

          <div className="contact-info-row">
            <span className="contact-icon">✉️</span>
            <span>{CONTACT_DATA.email}</span>
          </div>

          <div className="contact-info-row">
            <span className="contact-icon">📍</span>
            <span>{CONTACT_DATA.address}</span>
          </div>

          <div className="contact-info-row">
            <span className="contact-icon">🕐</span>
            <span>{CONTACT_DATA.workingHours}</span>
          </div>
        </div>

        {/* Sosyal medya linkleri: CONTACT_DATA.socials dizisindeki her obje için bir link */}
        <div className="contact-socials">
          {CONTACT_DATA.socials.map((social) => (
            <a
              key={social.platform}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-social-link"
            >
              {social.platform}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Contact;