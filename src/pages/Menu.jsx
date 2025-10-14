import './Menu.css';

export default function Menu() {
  const menuItems = [
    {
      category: "Nigiri Sushi",
      items: [
        { name: "Salmon (Sake)", price: "$5.50" },
        { name: "Tuna (Maguro)", price: "$6.00" },
        { name: "Yellow Tail (Hamachi)", price: "$6.50" }
      ]
    },
    {
      category: "Maki Rolls",
      items: [
        { name: "California Roll", price: "$8.00" },
        { name: "Spicy Tuna Roll", price: "$9.00" },
        { name: "Dragon Roll", price: "$12.00" }
      ]
    },
    {
      category: "Special Rolls",
      items: [
        { name: "Rainbow Roll", price: "$14.00" },
        { name: "Volcano Roll", price: "$15.00" },
        { name: "Spider Roll", price: "$13.00" }
      ]
    }
  ];

  return (
    <div className="menu-container">
      <h1>Our Menu</h1>
      {menuItems.map((category, index) => (
        <div key={index} className="menu-category">
          <h2>{category.category}</h2>
          <div className="menu-items">
            {category.items.map((item, itemIndex) => (
              <div key={itemIndex} className="menu-item">
                <span className="item-name">{item.name}</span>
                <span className="item-price">{item.price}</span>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}