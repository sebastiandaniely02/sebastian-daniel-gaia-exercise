function ProductCard({
  id,
  name = "Unknown Product",
  price = 0,
  image = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ67p9L8PlgHmcRr0u4TrNYoggGfCq2AeC2A71OXbHN7g&s",
  isOnSale = false,
}) {
  return (
    <div className="product-card">
      <img src={image} alt={name} width="200" />
      <h3>{name}</h3>
      {isOnSale && <span className="sale-badge">ON SALE!</span>}
      <p>RM {price.toFixed(2)}</p>
    </div>
  );
}

export default ProductCard;
