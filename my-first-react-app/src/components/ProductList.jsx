import ProductCard from "./ProductCard";

function ProductList() {
  const products = [
    { id: 1, name: "Wireless Mouse", price: 49.9, image: "https://placehold.co/200x150?text=Mouse", isOnSale: true },
    { id: 2, name: "Mechanical Keyboard", price: 259, image: "https://placehold.co/200x150?text=Keyboard" },
    { id: 3, name: "USB-C Hub", price: 89.5, image: "https://placehold.co/200x150?text=Hub", isOnSale: true },
    { id: 4 },
  ];

  return (
    <div className="product-list">
      {products.map(product => (
        <ProductCard key={product.id} {...product} />
      ))}
    </div>
  );
}

export default ProductList;