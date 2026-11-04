// Child component: shows the restaurant's information at the top of the page
function RestaurantHeader({
  restaurantName = "Our Restaurant",
  tagline = "Delicious food for everyone",
  rating = 0,
  cuisine = "International",
}) {
  // Helper function: turns the rating number into star emojis
  const renderStars = (count) => {
    // Keep the number between 0 and 5, and round it (e.g. 4.4 -> 4)
    const stars = Math.min(5, Math.max(0, Math.round(count)));
    return "⭐".repeat(stars);
  };

  return (
    <header className="restaurant-header">
      <h1>{restaurantName}</h1>
      <p className="tagline">{tagline}</p>
      <p>Cuisine: {cuisine}</p>
      <p>
        Rating: {rating > 0 ? renderStars(rating) : "No rating yet"} ({rating}/5)
      </p>
    </header>
  );
}

export default RestaurantHeader;