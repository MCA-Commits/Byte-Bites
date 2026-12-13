import RestaurantCard from "./RestaurantCard.jsx";

export default function Wishlist({
  restaurants,
  favorites,
  onToggleFavorite,
  onSelectRestaurant,
  onNavigate,
}) {
  return (
    <main className="page-shell app-page wishlist-page">
      <button className="back-link" onClick={() => onNavigate("/")} type="button">
        ← Continue browsing
      </button>
      <div className="wishlist-heading">
        <div>
          <p className="section-kicker">SAVED FOR LATER</p>
          <h1>Your wishlist</h1>
        </div>
        <span className="wishlist-count">
          {restaurants.length} {restaurants.length === 1 ? "place" : "places"}
        </span>
      </div>

      {restaurants.length ? (
        <div className="restaurant-grid">
          {restaurants.map((restaurant) => (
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
        <section className="empty-wishlist">
          <span aria-hidden="true">♡</span>
          <h2>Your wishlist is empty</h2>
          <p>Tap the heart on a restaurant to save it for later.</p>
          <button className="action-button" onClick={() => onNavigate("/")} type="button">
            Explore restaurants
          </button>
        </section>
      )}
    </main>
  );
}
