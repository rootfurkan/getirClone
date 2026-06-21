import { MOCK_CATEGORIES } from "../data/products"; // kendi datamızdaki kategorileri kullanıyoruz

// onCategoryClick: kategori tıklanınca App.jsx'e hangi kategorinin seçildiğini iletir
function Categories({ onCategoryClick }) {
  return (
    <section className="categories">
      <div className="categories-container">
        <h2 className="categories-title">Kategoriler</h2>

        <div className="categories-list">
          {MOCK_CATEGORIES.map((category) => (
            // tıklanınca onCategoryClick ile kategori adını App.jsx'e gönder
            <button
              key={category.id}
              className="category-item"
              onClick={() => onCategoryClick(category.name)}
            >
              <span className="category-image-box">
                <img
                  src={category.image}
                  alt={category.name}
                  className="category-image"
                />
              </span>
              <span className="category-name">{category.name}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Categories;
