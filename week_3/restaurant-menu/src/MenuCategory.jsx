import MenuItem from "./MenuItem";

// Child component: groups many MenuItem cards under one category title
function MenuCategory({ categoryName = "Category", items = [], onItemOrder }) {
  // Check: is "items" a real array AND does it have at least 1 item?
  const hasItems = Array.isArray(items) && items.length > 0;

  return (
    <section className="menu-category">
      <h2>{categoryName}</h2>

      {hasItems ? (
        <div className="menu-items">
          {items.map((item) => (
            // {...item} = spread operator: passes every field of item as a prop
            <MenuItem key={item.id} {...item} onOrder={onItemOrder} />
          ))}
        </div>
      ) : (
        <p>No items available in this category</p>
      )}
    </section>
  );
}

export default MenuCategory;