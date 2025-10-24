import React, { useState, useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { useCart } from '../context/CartContext';

// ============================================
// EASY CONFIGURATION - EDIT YOUR MENU HERE
// ============================================
const MENU_DATA = {
  items: [
    {
      id: 1,
      name: "Salmon Nigiri",
      category: "Nigiri",
      type: "box",
      description: "Fresh salmon over pressed sushi rice",
      image: "https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=400&h=300&fit=crop",
      price: 8.99,
      calories: 180,
      protein: 12,
      carbs: 15,
      fat: 8,
      ingredients: ["Salmon", "Rice", "Wasabi", "Soy Sauce"]
    },
    {
      id: 2,
      name: "Tuna Nigiri",
      category: "Nigiri",
      type: "box",
      description: "Premium tuna on seasoned rice",
      image: "https://images.unsplash.com/photo-1617196034796-73dfa7b1fd56?w=400&h=300&fit=crop",
      price: 9.99,
      calories: 165,
      protein: 14,
      carbs: 14,
      fat: 6,
      ingredients: ["Tuna", "Rice", "Wasabi", "Soy Sauce"]
    },
    {
      id: 3,
      name: "California Roll",
      category: "Rolls",
      type: "roll",
      description: "Classic roll with crab, avocado, and cucumber",
      image: "https://images.unsplash.com/photo-1611143669185-af224c5e3252?w=400&h=300&fit=crop",
      price: 12.99,
      calories: 255,
      protein: 8,
      carbs: 38,
      fat: 7,
      ingredients: ["Crab", "Avocado", "Cucumber", "Rice", "Nori", "Sesame"]
    },
    {
      id: 4,
      name: "Spicy Tuna Roll",
      category: "Rolls",
      type: "roll",
      description: "Tuna with spicy mayo and cucumber",
      image: "https://images.unsplash.com/photo-1617196034183-421b4917c92d?w=400&h=300&fit=crop",
      price: 13.99,
      calories: 290,
      protein: 15,
      carbs: 35,
      fat: 10,
      ingredients: ["Tuna", "Spicy Mayo", "Cucumber", "Rice", "Nori", "Chili"]
    },
    {
      id: 5,
      name: "Salmon Sashimi",
      category: "Sashimi",
      type: "box",
      description: "6 pieces of fresh salmon slices",
      image: "https://images.unsplash.com/photo-1580822184713-fc5400e7fe10?w=400&h=300&fit=crop",
      price: 16.99,
      calories: 210,
      protein: 22,
      carbs: 0,
      fat: 13,
      ingredients: ["Salmon", "Wasabi", "Pickled Ginger", "Soy Sauce"]
    },
    {
      id: 6,
      name: "Dragon Roll",
      category: "Rolls",
      type: "roll",
      description: "Eel and cucumber topped with avocado",
      image: "https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=400&h=300&fit=crop",
      price: 15.99,
      calories: 320,
      protein: 12,
      carbs: 42,
      fat: 12,
      ingredients: ["Eel", "Cucumber", "Avocado", "Rice", "Nori", "Eel Sauce"]
    },
    {
      id: 7,
      name: "Mochi Ice Cream",
      category: "Desserts",
      type: "box",
      description: "Japanese rice cake with ice cream filling",
      image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=400&h=300&fit=crop",
      price: 6.99,
      calories: 110,
      protein: 2,
      carbs: 18,
      fat: 3,
      ingredients: ["Mochi", "Ice Cream", "Sugar"]
    },
    {
      id: 8,
      name: "Rainbow Roll",
      category: "Rolls",
      type: "roll",
      description: "California roll topped with assorted fish",
      image: "https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=400&h=300&fit=crop",
      price: 17.99,
      calories: 350,
      protein: 18,
      carbs: 45,
      fat: 11,
      ingredients: ["Salmon", "Tuna", "Crab", "Avocado", "Cucumber", "Rice"]
    }
  ]
};

export const Menu = () => {
  const [priceRange, setPriceRange] = useState([0, 50]);
  const [calorieFilter, setCalorieFilter] = useState(null); // 'high' or 'low'
  const [typeFilter, setTypeFilter] = useState([]); // ['box', 'roll']
  const [categoryFilter, setCategoryFilter] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('price-low');
  const [selectedItem, setSelectedItem] = useState(null);
  const [customIngredients, setCustomIngredients] = useState({});
  const [specialNote, setSpecialNote] = useState('');
  const location = useLocation();
  const { addItem } = useCart();

  // Keep track of previous body overflow and lock body scroll when right-panel is open
  const prevBodyOverflow = useRef('');
  useEffect(() => {
    if (typeof document === 'undefined') return;
    if (selectedItem) {
      prevBodyOverflow.current = document.body.style.overflow || '';
      document.body.style.overflow = 'hidden';
      try { if (window.lenis) window.lenisPaused = true; } catch (e) {}
    } else {
      document.body.style.overflow = prevBodyOverflow.current || '';
      try { if (window.lenis) window.lenisPaused = false; } catch (e) {}
    }

    return () => {
      document.body.style.overflow = prevBodyOverflow.current || '';
      try { if (window.lenis) window.lenisPaused = false; } catch (e) {}
    };
  }, [selectedItem]);

  const categories = ['Nigiri', 'Sashimi', 'Rolls', 'Desserts'];

  const handlePriceChange = (e, index) => {
    const newRange = [...priceRange];
    newRange[index] = Number(e.target.value);
    setPriceRange(newRange);
  };

  const toggleType = (type) => {
    setTypeFilter(prev => 
      prev.includes(type) ? prev.filter(t => t !== type) : [...prev, type]
    );
  };

  const toggleCategory = (category) => {
    setCategoryFilter(prev => 
      prev.includes(category) ? prev.filter(c => c !== category) : [...prev, category]
    );
  };

  const clearFilters = () => {
    setPriceRange([0, 50]);
    setCalorieFilter(null);
    setTypeFilter([]);
    setCategoryFilter([]);
    setSearchQuery('');
  };

  const toggleIngredient = (ingredient) => {
    setCustomIngredients(prev => ({
      ...prev,
      [ingredient]: !prev[ingredient]
    }));
  };

  // Smooth-scrolling helper for inner panels (provides a smooth animated scroll independent of Lenis)
  const scrollAnimRef = React.useRef(null);
  const smoothScrollBy = (el, deltaY) => {
    if (!el) return;
    cancelAnimationFrame(scrollAnimRef.current);
    const start = el.scrollTop;
    const duration = 300; // ms
    const target = start + deltaY;
    const startTime = performance.now();

    const step = (time) => {
      const t = Math.min(1, (time - startTime) / duration);
      // easeOutQuad
      const eased = t * (2 - t);
      el.scrollTop = start + (target - start) * eased;
      if (t < 1) scrollAnimRef.current = requestAnimationFrame(step);
    };

    scrollAnimRef.current = requestAnimationFrame(step);
  };

  let filteredItems = MENU_DATA.items.filter(item => {
    // Price filter
    if (item.price < priceRange[0] || item.price > priceRange[1]) return false;
    
    // Calorie filter
    if (calorieFilter === 'high' && item.calories < 250) return false;
    if (calorieFilter === 'low' && item.calories >= 250) return false;
    
    // Type filter
    if (typeFilter.length > 0 && !typeFilter.includes(item.type)) return false;
    
    // Category filter
    if (categoryFilter.length > 0 && !categoryFilter.includes(item.category)) return false;
    
    // Search filter
    if (searchQuery && !item.name.toLowerCase().includes(searchQuery.toLowerCase())) return false;
    
    return true;
  });

  // Apply price-only sorting
  if (sortBy === 'price-low') {
    filteredItems = filteredItems.slice().sort((a, b) => a.price - b.price);
  } else if (sortBy === 'price-high') {
    filteredItems = filteredItems.slice().sort((a, b) => b.price - a.price);
  }

  return (
    <>
      <style>{`
        .menu-container {
          display: flex;
          min-height: 100vh;
          background: #f8f8f8;
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
        }

        /* LEFT SIDEBAR */
        .sidebar {
          width: 300px;
          background: white;
          padding: 24px;
          box-shadow: 2px 0 10px rgba(0, 0, 0, 0.05);
          overflow-y: auto;
          position: sticky;
          top: 70px;
          height: 100vh;
          margin-bottom: 20px;
        }

        .sidebar-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 24px;
        }

        .sidebar-header h3 {
          font-size: 18px;
          font-weight: 700;
          margin: 0;
        }

        .clear-btn {
          background: none;
          border: none;
          color: #e74c3c;
          font-size: 14px;
          font-weight: 600;
          cursor: pointer;
          padding: 0;
        }

        .clear-btn:hover {
          text-decoration: underline;
        }

        .filter-section {
          margin-bottom: 32px;
        }

        .filter-section h4 {
          font-size: 14px;
          font-weight: 600;
          margin-bottom: 12px;
          color: #333;
        }

        .price-range {
          margin-bottom: 16px;
        }

        .price-inputs {
          display: flex;
          gap: 12px;
          margin-top: 12px;
        }

        .price-input {
          flex: 1;
          padding: 8px;
          border: 1px solid #ddd;
          border-radius: 6px;
          font-size: 14px;
        }

        .range-slider {
          width: 100%;
          height: 6px;
          background: linear-gradient(to right, #e74c3c 0%, #e74c3c 50%, #ddd 50%, #ddd 100%);
          border-radius: 3px;
          position: relative;
          margin: 16px 0;
        }

        .filter-buttons {
          display: flex;
          gap: 8px;
          flex-wrap: wrap;
        }

        .filter-btn {
          padding: 10px 16px;
          border: 2px solid #ddd;
          background: white;
          border-radius: 8px;
          font-size: 13px;
          font-weight: 500;
          cursor: pointer;
          transition: all 0.2s;
          display: flex;
          align-items: center;
          gap: 6px;
        }

        .filter-btn:hover {
          border-color: #e74c3c;
        }

        .filter-btn.active {
          background: #e74c3c;
          color: white;
          border-color: #e74c3c;
        }

        .filter-btn-icon {
          width: 20px;
          height: 20px;
        }

        /* MAIN CONTENT */
        .main-content-menu {
          flex: 1;
          padding: 24px;
          max-width: ${selectedItem ? 'calc(100% - 700px)' : '100%'};
          transition: max-width 0.3s;
        }

        .top-bar {
          background: white;
          padding: 20px;
          border-radius: 12px;
          margin-bottom: 24px;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
          display: flex;
          gap: 16px;
          align-items: center;
        }

        .search-box {
          flex: 1;
          position: relative;
        }

        .search-input {
          width: 100%;
          padding: 12px 16px 12px 44px;
          padding-right: 40px;
          border: 2px solid #ddd;
          border-radius: 8px;
          font-size: 15px;
          transition: border-color 0.2s;
        }

        .search-input:focus {
          outline: none;
          border-color: #e74c3c;
        }

        .search-icon {
          position: absolute;
          left: 14px;
          top: 50%;
          transform: translateY(-50%);
          width: 20px;
          height: 20px;
          color: #999;
        }

        .search-clear-btn {
          position: absolute;
          right: 12px;
          top: 50%;
          transform: translateY(-50%);
          background: none;
          border: none;
          padding: 0;
          width: 30px;
          height: 30px;
          cursor: pointer;
          color: #999;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 25px;
          transition: color 0.2s;
        }

        .search-clear-btn:hover {
          color: #e74c3c;
        }

        .sort-select {
          padding: 12px 16px;
          border: 2px solid #ddd;
          border-radius: 8px;
          font-size: 14px;
          font-weight: 500;
          background: white;
          cursor: pointer;
          min-width: 160px;
        }

        .sort-select:hover {
          border-color: #e74c3c;
        }

        .sort-select:focus {
          outline: none;
          border-color: #e74c3c;
          box-shadow: 0 0 0 3px rgba(231, 76, 60, 0.1);
        }

        .sort-select option {
          padding: 12px;
          font-size: 14px;
          background: white;
          color: #e74c3c;
        }

        .sort-select option:hover {
          background: #e74c3c;
          color: white;
        }
        
        

        


        .menu-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
          gap: 24px;
        }

        .menu-card {
          background: white;
          border-radius: 12px;
          overflow: hidden;
          box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
          transition: transform 0.2s, box-shadow 0.2s;
          cursor: pointer;
        }

        .menu-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 6px 20px rgba(0, 0, 0, 0.12);
        }

        .card-image {
          width: 100%;
          height: 200px;
          object-fit: cover;
        }

        .card-content {
          padding: 16px;
        }

        .card-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: 8px;
        }

        .card-title {
          font-size: 18px;
          font-weight: 700;
          margin: 0 0 4px 0;
          color: #333;
        }

        .card-description {
          font-size: 13px;
          color: #666;
          margin: 0 0 12px 0;
          line-height: 1.4;
        }

        .card-info {
          display: flex;
          gap: 16px;
          margin-bottom: 12px;
          font-size: 13px;
        }

        .info-item {
          display: flex;
          align-items: center;
          gap: 4px;
          color: #666;
        }

        .info-icon {
          width: 16px;
          height: 16px;
        }

        .card-footer {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding-top: 12px;
          border-top: 1px solid #eee;
        }

        .card-price {
          font-size: 24px;
          font-weight: 700;
          color: #333;
        }

        .add-btn {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          background: #e74c3c;
          color: white;
          border: none;
          font-size: 24px;
          cursor: pointer;
          transition: all 0.2s;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .add-btn:hover {
          background: #c0392b;
          transform: scale(1.1);
        }

        /* RIGHT PANEL */
        .right-panel {
          width: 400px;
          background: white;
          box-shadow: -2px 0 10px rgba(0, 0, 0, 0.05);
          position: fixed;
          right: 0;
          top: 70px;
          height: 90vh;
          overflow-y: auto;
          padding: 24px;
          transform: ${selectedItem ? 'translateX(0)' : 'translateX(100%)'};
          transition: transform 0.3s;
          z-index: 100;
        }

        .panel-overlay {
          position: fixed;
          inset: 0;
          background: rgba(0,0,0,0.28);
          z-index: 99;
        }

        .special-section {
          margin: 20px 0 12px 0;
        }

        .special-note {
          width: 100%;
          min-height: 80px;
          padding: 12px;
          border-radius: 8px;
          border: 1px solid #ddd;
          resize: vertical;
          font-size: 14px;
        }

        .panel-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 20px;
        }

        .close-btn {
          background: none;
          border: none;
          font-size: 28px;
          cursor: pointer;
          color: #999;
          padding: 0;
          width: 32px;
          height: 32px;
        }

        .close-btn:hover {
          color: #333;
        }

        .panel-image {
          width: 100%;
          height: 300px;
          object-fit: cover;
          border-radius: 12px;
          margin-bottom: 20px;
        }

        .panel-title {
          font-size: 28px;
          font-weight: 700;
          margin: 0 0 8px 0;
        }

        .panel-description {
          color: #666;
          margin-bottom: 20px;
          line-height: 1.6;
        }

        .nutrition-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 12px;
          margin-bottom: 24px;
          padding: 16px;
          background: #f8f8f8;
          border-radius: 8px;
        }

        .nutrition-item {
          text-align: center;
        }

        .nutrition-value {
          font-size: 20px;
          font-weight: 700;
          color: #333;
        }

        .nutrition-label {
          font-size: 12px;
          color: #666;
          margin-top: 4px;
        }

        .ingredients-section {
          margin-bottom: 24px;
        }

        .ingredients-section h4 {
          font-size: 16px;
          font-weight: 600;
          margin-bottom: 12px;
        }

        .ingredients-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 8px;
        }

        .ingredient-item {
          padding: 12px;
          border: 2px solid #ddd;
          border-radius: 8px;
          text-align: center;
          cursor: pointer;
          transition: all 0.2s;
          position: relative;
        }

        .ingredient-item:hover {
          border-color: #e74c3c;
        }

        .ingredient-item.removed {
          opacity: 0.4;
          border-color: #e74c3c;
          background: #fee;
        }

        .ingredient-item.removed::after {
          content: '×';
          position: absolute;
          top: 4px;
          right: 8px;
          color: #e74c3c;
          font-size: 20px;
          font-weight: 700;
        }

        .panel-price {
          font-size: 32px;
          font-weight: 700;
          text-align: center;
          margin-bottom: 16px;
        }

        .cart-btn {
          width: 100%;
          padding: 16px;
          background: #e74c3c;
          color: white;
          border: none;
          border-radius: 8px;
          font-size: 16px;
          font-weight: 600;
          cursor: pointer;
          transition: background 0.2s;
        }

        .cart-btn:hover {
          background: #c0392b;
        }

        @media (max-width: 1200px) {
          .sidebar {
            width: 250px;
          }

          .right-panel {
            width: 350px;
          }
        }

        @media (max-width: 768px) {
          .menu-container {
            flex-direction: column;
          }

          .sidebar {
            width: 100%;
            height: auto;
            position: relative;
          }

          .main-content-menu {
            max-width: 100%;
          }

          .right-panel {
            width: 100%;
          }

          .menu-grid {
            grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
          }
        }
        
        @media (max-width: 1000px) {
          .main-content-menu {
              max-width: calc(100% - 600px);
          }
        }


      `}</style>

      <div className="menu-container">
        {/* LEFT SIDEBAR */}
        <div className="sidebar">
          <div className="sidebar-header">
            <h3>Add Filters</h3>
            <button className="clear-btn" onClick={clearFilters}>Clear All</button>
          </div>

          {/* Price Range */}
          <div className="filter-section">
            <h4>Price Range: ${priceRange[0]} - ${priceRange[1]}</h4>
            <div className="price-inputs">
              <input 
                type="number" 
                className="price-input" 
                value={priceRange[0]}
                onChange={(e) => handlePriceChange(e, 0)}
                min="0"
                max="50"
              />
              <input 
                type="number" 
                className="price-input" 
                value={priceRange[1]}
                onChange={(e) => handlePriceChange(e, 1)}
                min="0"
                max="50"
              />
            </div>
          </div>

          {/* Calorie Filters */}
          <div className="filter-section">
            <h4>Calories</h4>
            <div className="filter-buttons">
              <button 
                className={`filter-btn ${calorieFilter === 'high' ? 'active' : ''}`}
                onClick={() => setCalorieFilter(calorieFilter === 'high' ? null : 'high')}
              >
                🔥 High Calories
              </button>
              <button 
                className={`filter-btn ${calorieFilter === 'low' ? 'active' : ''}`}
                onClick={() => setCalorieFilter(calorieFilter === 'low' ? null : 'low')}
              >
                🥗 Low Calories
              </button>
            </div>
          </div>

          {/* Type Filters */}
          <div className="filter-section">
            <h4>Type</h4>
            <div className="filter-buttons">
              <button 
                className={`filter-btn ${typeFilter.includes('box') ? 'active' : ''}`}
                onClick={() => toggleType('box')}
              >
                📦 Box
              </button>
              <button 
                className={`filter-btn ${typeFilter.includes('roll') ? 'active' : ''}`}
                onClick={() => toggleType('roll')}
              >
                🍱 Rolls
              </button>
            </div>
          </div>

          {/* Category Filters */}
          <div className="filter-section">
            <h4>Categories</h4>
            <div className="filter-buttons">
              {categories.map(category => (
                <button 
                  key={category}
                  className={`filter-btn ${categoryFilter.includes(category) ? 'active' : ''}`}
                  onClick={() => toggleCategory(category)}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* MAIN CONTENT */}
        <div className="main-content-menu">
          {/* Top Bar */}
          <div className="top-bar">
            <div className="search-box">
              <svg className="search-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <input 
                type="text" 
                className="search-input" 
                placeholder="Search sushi..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              {searchQuery && (
                <button 
                  className="search-clear-btn"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                >
                  ×
                </button>
              )}
            </div>
            <select className="sort-select" value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
            </select>
          </div>

          {/* Menu Grid */}
          <div className="menu-grid">
            {filteredItems.map(item => (
              <div 
                key={item.id} 
                className="menu-card"
                onClick={() => {
                  setSelectedItem(item);
                  setCustomIngredients({});
                }}
              >
                <img src={item.image} alt={item.name} className="card-image" />
                <div className="card-content">
                  <h3 className="card-title">{item.name}</h3>
                  <p className="card-description">{item.description}</p>
                  
                  <div className="card-info">
                    <div className="info-item">
                      <span>🔥 {item.calories} kcal</span>
                    </div>
                    <div className="info-item">
                      <span>💪 {item.protein}g</span>
                    </div>
                  </div>

                  <div className="card-footer">
                    <div className="card-price">${item.price.toFixed(2)}</div>
                    <button
                      className="add-btn"
                      onClick={(e) => {
                        e.stopPropagation();
                        const added = addItem({ id: item.id, name: item.name, price: item.price, image: item.image, calories: item.calories, customizations: [], note: '' });
                        // addItem shows toast; no further action needed here
                      }}
                    >+
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT PANEL */}
        {selectedItem && (
          <>
            {/* overlay behind the panel; clicking it closes the panel */}
            <div
              className="panel-overlay"
              onMouseDown={(e) => {
                if (e.target === e.currentTarget) setSelectedItem(null);
              }}
            />

            <div
              className="right-panel"
              onWheel={(e) => {
                // Prevent Lenis from stealing the wheel; animate the panel scroll smoothly
                e.stopPropagation();
                e.preventDefault();
                smoothScrollBy(e.currentTarget, e.deltaY);
              }}
            >
            <div className="panel-header">
              <h3>Details</h3>
              <button className="close-btn" onClick={() => setSelectedItem(null)}>x</button>
            </div>

            <img src={selectedItem.image} alt={selectedItem.name} className="panel-image" />
            
            <h2 className="panel-title">{selectedItem.name}</h2>
            <p className="panel-description">{selectedItem.description}</p>

            <div className="nutrition-grid">
              <div className="nutrition-item">
                <div className="nutrition-value">{selectedItem.calories}</div>
                <div className="nutrition-label">Calories</div>
              </div>
              <div className="nutrition-item">
                <div className="nutrition-value">{selectedItem.protein}g</div>
                <div className="nutrition-label">Protein</div>
              </div>
              <div className="nutrition-item">
                <div className="nutrition-value">{selectedItem.carbs}g</div>
                <div className="nutrition-label">Total Carbs</div>
              </div>
              <div className="nutrition-item">
                <div className="nutrition-value">{selectedItem.fat}g</div>
                <div className="nutrition-label">Total Fat</div>
              </div>
            </div>

            <div className="ingredients-section">
              <h4>Choose Ingredients</h4>
              <div className="ingredients-grid">
                {selectedItem.ingredients.map(ingredient => (
                  <div 
                    key={ingredient}
                    className={`ingredient-item ${customIngredients[ingredient] ? 'removed' : ''}`}
                    onClick={() => toggleIngredient(ingredient)}
                  >
                    {ingredient}
                  </div>
                ))}
              </div>
            </div>

            <div className="special-section">
              <h4>Special instructions</h4>
              <textarea
                className="special-note"
                placeholder="Any allergies or requests for the chef..."
                value={specialNote}
                onChange={(e) => setSpecialNote(e.target.value)}
                rows={4}
              />
            </div>

            <div className="panel-price">${selectedItem.price.toFixed(2)}</div>
            <button
              className="cart-btn"
              onClick={() => {
                const removed = Object.keys(customIngredients).filter(k => customIngredients[k]);
                addItem({ id: selectedItem.id, name: selectedItem.name, price: selectedItem.price, image: selectedItem.image, calories: selectedItem.calories, customizations: removed, note: specialNote || '' });
                setSelectedItem(null);
                setCustomIngredients({});
                setSpecialNote('');
              }}
            >Add to Cart</button>
          </div>
          </>
        )}
      </div>
    </>
  );
};

export default Menu;