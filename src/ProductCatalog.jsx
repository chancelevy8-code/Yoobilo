import React, { useState, useRef } from 'react';
import { Search, SlidersHorizontal, ChevronUp, ChevronDown } from 'lucide-react';
import { PRODUCTS_DATA } from './productsData';
import defaultProductImg from './assets/produit.jfif'; 
import './ProductCatalog.css';

const ProductCatalog = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Toutes les catégories');
  const [selectedStore, setSelectedStore] = useState('Toutes les enseignes');
  const tabsRef = useRef(null);

  const categories = ['Toutes les catégories', 'Épicerie', 'Fruits & Légumes', 'Produits frais', 'Boissons', 'Hygiène'];
  const stores = ['Toutes les enseignes', 'Auchan Sacré-Cœur', 'Auchan Mermoz', 'BringMe', 'Auchan Yoff', 'Carrefour'];

  // Filtrage triple : Recherche + Catégorie + Enseigne
  const filteredProducts = PRODUCTS_DATA.filter((product) => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'Toutes les catégories' || product.category === selectedCategory;
    const matchesStore =
      selectedStore === 'Toutes les enseignes' ||
      product.store.toLowerCase().includes(selectedStore.toLowerCase());

    return matchesSearch && matchesCategory && matchesStore;
  });

  const scrollTabs = (offset) => {
    if (tabsRef.current) {
      tabsRef.current.scrollBy({ left: offset, behavior: 'smooth' });
    }
  };

  return (
    <section className="catalog-section">
      {/* En-tête aligné à gauche */}
      <div className="catalog-header">
        <h2>Cherchez un produit, commandez dans l'app</h2>
        <p>Parcourez le catalogue des enseignes partenaires. Pour commander, téléchargez l'application Yoobilo.</p>
      </div>

      {/* Grande barre de recherche pilule */}
      <div className="search-pill-bar">
        <div className="search-input-box">
          <Search size={20} color="#6B7280" />
          <input
            type="text"
            placeholder="Recherchez un produit (riz, huile, lait)"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="category-pill-btn">
          <SlidersHorizontal size={16} color="#102c1a" />
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
          >
            {categories.map((cat) => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Onglets des enseignes partenaires */}
      <div className="stores-tabs-row">
        <div className="stores-tabs-list" ref={tabsRef}>
          {stores.map((store) => (
            <button
              key={store}
              className={`store-tab ${selectedStore === store ? 'active' : ''}`}
              onClick={() => setSelectedStore(store)}
            >
              {store}
            </button>
          ))}
        </div>

        {/* Boutons de navigation à droite de la barre d'onglets */}
        <div className="tabs-scroll-controls">
          <button onClick={() => scrollTabs(-150)} aria-label="Précédent">
            <ChevronUp size={12} />
          </button>
          <span className="scroll-dot"></span>
          <button onClick={() => scrollTabs(150)} aria-label="Suivant">
            <ChevronDown size={12} />
          </button>
        </div>
      </div>

      {/* Grille des cartes produits */}
      <div className="cards-grid">
        {filteredProducts.map((item) => (
          <div key={item.id} className="product-visual-card">
            <div className="product-image-box">
              <img src={defaultProductImg} alt={item.name} />
            </div>

            <div className="product-card-body">
              <h3>{item.name}</h3>
              <p className="product-store">{item.store}</p>
              <p className="product-price">{item.price}</p>
              <button className="btn-green-full">Commander dans l'app</button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ProductCatalog;
