// Child component: shows ONE menu item (one food card)
function MenuItem({
  name = "Menu Item",
  description = "",
  price = 0,
  category = "general",
  isVegetarian = false,
  isSpicy = false,
  image = "/default-food.jpg",
  onOrder,
}) {
  // When the button is clicked, send the item's name and price UP to the parent
  const handleOrderClick = () => {
    if (onOrder) {
      onOrder(name, price);
    }
  };

  return (
    <div className="menu-item">
      <img src={image} alt={name} />
      <h3>{name}</h3>
      <p className="price">RM {price.toFixed(2)}</p>

      {/* Conditional rendering: only show description if it is not empty */}
      {description && <p className="description">{description}</p>}

      {/* Conditional rendering: only show the tag if the boolean is true */}
      <div className="tags">
        {isVegetarian && <span className="tag">🌱 Vegetarian</span>}
        {isSpicy && <span className="tag">🌶️ Spicy</span>}
      </div>

      <p className="category">Category: {category}</p>
      <button onClick={handleOrderClick}>Order Now</button>
    </div>
  );
}

export default MenuItem;