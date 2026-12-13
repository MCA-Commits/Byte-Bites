import { useState } from "react";
import RestaurantCard from "./RestaurantCard.jsx";

export default function RestaurantList({
  restaurants,
  searchTerm,
  selectedCategory,
  onSelectRestaurant,
  favorites = [],
  onToggleFavorite,
}) {
  const [sortBy, setSortBy] = useState("recommended");
  const normalizedSearch = searchTerm.trim().toLowerCase();
  const normalizedCategory = selectedCategory.toLowerCase();
  const filteredRestaurants = restaurants.filter((restaurant) => {
    const matchesSearch =
      !normalizedSearch ||
      [restaurant.name, restaurant.cuisine, ...restaurant.tags]
        .join(" ")
        .toLowerCase()
        .includes(normalizedSearch);
    const matchesCategory =
      !normalizedCategory || restaurant.tags.includes(normalizedCategory);

    return matchesSearch && matchesCategory;
  });
  const sortedRestaurants = [...filteredRestaurants].sort((first, second) => {
    if (sortBy === "rating") {
      return Number(second.rating) - Number(first.rating);
    }
    if (sortBy === "delivery") {
      return parseInt(first.deliveryTime, 10) - parseInt(second.deliveryTime, 10);
    }
    if (sortBy === "price") {
      return parseInt(first.priceForTwo.replace(/\D/g, ""), 10) -
        parseInt(second.priceForTwo.replace(/\D/g, ""), 10);
    }
    return 0;
  });

  return (
    <section
      className="restaurant-section page-shell"
      id="restaurants"
      aria-labelledby="restaurant-title"
    >
      <div className="section-heading restaurant-heading">
        <div>
          <p className="section-kicker">HANDPICKED FOR YOU</p>
          <h2 id="restaurant-title">
            {selectedCategory
              ? `${selectedCategory} favorites`
              : "Popular near you"}
          </h2>
        </div>
        <div className="restaurant-tools">
          <label className="restaurant-sort">
            <span>Sort by</span>
            <select
              value={sortBy}
              onChange={(event) => setSortBy(event.target.value)}
              aria-label="Sort restaurants"
            >
              <option value="recommended">Recommended</option>
              <option value="rating">Top rated</option>
              <option value="delivery">Fastest delivery</option>
              <option value="price">Lowest price</option>
            </select>
          </label>
          <p className="restaurant-count">
            {filteredRestaurants.length} places to make you smile
          </p>
        </div>
      </div>

      {sortedRestaurants.length > 0 ? (
        <div className="restaurant-grid">
          {sortedRestaurants.map((restaurant) => (
            <RestaurantCard
              key={restaurant.id}
              onSelect={() => onSelectRestaurant(restaurant.id)}
              restaurant={restaurant}
              isFavorite={favorites.includes(restaurant.id)}
              onToggleFavorite={onToggleFavorite}
            />
          ))}
        </div>
      ) : (
        <div className="empty-results">
          <span aria-hidden="true">🍽️</span>
          <h3>No bites found just yet</h3>
          <p>Try another search or choose a different category.</p>
        </div>
      )}
    </section>
  );
}
