import RestaurantHeader from "./RestaurantHeader";
import MenuCategory from "./MenuCategory";
import "./MenuApp.css";

// Parent (main) component: holds all the data and passes it DOWN as props
function MenuApp() {
  // 1. Restaurant info object
  const restaurantInfo = {
    restaurantName: "Sabah Spice Kitchen",
    tagline: "Authentic flavours, made fresh daily",
    rating: 4,
    cuisine: "Malaysian Fusion",
  };

  // 2 & 3. Menu data object with 3 categories
  const menuData = {
    appetizers: [
      {
        id: 1,
        name: "Vegetable Spring Rolls",
        description: "Crispy rolls filled with cabbage, carrot and glass noodles",
        price: 8.5,
        category: "appetizers",
        isVegetarian: true,
        isSpicy: false,
        image: "https://placehold.co/300x200?text=Spring+Rolls",
      },
      {
        id: 2,
        name: "Chicken Satay",
        description: "Grilled chicken skewers served with peanut sauce",
        price: 12,
        category: "appetizers",
        isVegetarian: false,
        isSpicy: false,
        image: "https://placehold.co/300x200?text=Chicken+Satay",
      },
    ],
    mainCourses: [
      {
        id: 3,
        name: "Nasi Lemak Sambal",
        description: "Coconut rice with fried chicken and spicy sambal",
        price: 15.9,
        category: "main courses",
        isVegetarian: false,
        isSpicy: true,
        image: "https://placehold.co/300x200?text=Nasi+Lemak",
      },
      {
        id: 4,
        name: "Vegetable Fried Rice",
        description: "Wok-fried rice with mixed vegetables and egg",
        price: 11.5,
        category: "main courses",
        isVegetarian: true,
        isSpicy: false,
        image: "https://placehold.co/300x200?text=Fried+Rice",
      },
      {
        id: 5,
        name: "Grilled Salmon",
        description: "Salmon fillet with lemon butter sauce and salad",
        price: 28,
        category: "main courses",
        isVegetarian: false,
        isSpicy: false,
        image: "https://placehold.co/300x200?text=Grilled+Salmon",
      },
    ],
    desserts: [
      {
        id: 6,
        name: "Mango Sticky Rice",
        description: "Sweet sticky rice with fresh mango and coconut cream",
        price: 9.9,
        category: "desserts",
        isVegetarian: true,
        isSpicy: false,
        image: "https://placehold.co/300x200?text=Mango+Sticky+Rice",
      },
    ],
  };

  // 4. Callback function: the child calls this when "Order Now" is clicked
  const handleItemOrder = (itemName, price) => {
    alert(`Order placed: ${itemName} - RM ${price.toFixed(2)}`);
    console.log("New order:", { itemName, price });
  };

  // 5. Render the complete app
  return (
    <div className="menu-app">
      <RestaurantHeader {...restaurantInfo} />

      <MenuCategory
        categoryName="Appetizers"
        items={menuData.appetizers}
        onItemOrder={handleItemOrder}
      />
      <MenuCategory
        categoryName="Main Courses"
        items={menuData.mainCourses}
        onItemOrder={handleItemOrder}
      />
      <MenuCategory
        categoryName="Desserts"
        items={menuData.desserts}
        onItemOrder={handleItemOrder}
      />
    </div>
  );
}

export default MenuApp;