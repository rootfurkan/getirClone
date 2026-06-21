const features = [
  {
    id: 1,
    title: "Her siparişine bir kampanya",
    description:
      "Getir'de vereceğin her siparişe uygun bir kampanya bulabilirsin.",
    image:
      "https://getir.com/_next/static/images/intro-in-minutes-f21f64d0bcaec79772593d313e3f5346.svg",
  },
  {
    id: 2,
    title: "Dakikalar içinde kapında",
    description:
      "Getir'le siparişin dakikalar içinde kapına gelir.",
    image:
      "https://getir.com/_next/static/images/intro-market-courier-de4442e7e2d3fabf372237f98a7f3a92.svg",
  },
  {
    id: 3,
    title: "Binlerce çeşit mutluluk",
    description:
      "Getir'de binlerce çeşit arasından seçimini yapabilirsin.",
    image:
      "https://getir.com/_next/static/images/intro-discount-372bedbf1eb0b6e1516eaa239a6fc8c6.svg",
  },
];

function Features() {
  return (
    <section className="features">
      <div className="features-container">
        {features.map((feature) => (
          <article key={feature.id} className="feature-card">
            <img
              src={feature.image}
              alt={feature.title}
              className="feature-image"
            />

            <h3 className="feature-title">
              {feature.title}
            </h3>

            <p className="feature-description">
              {feature.description}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Features;