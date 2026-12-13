export default function RestaurantCard({
  restaurant,
  onSelect,
  isFavorite = false,
  onToggleFavorite,
}) {
  function toggleFavorite(event) {
    event.preventDefault();
    event.stopPropagation();
    onToggleFavorite?.(restaurant.id);
  }

  return (
    <div className="restaurant-card-shell">
      <a
        className="restaurant-card"
        href={`/menu/${restaurant.id}`}
        onClick={(event) => {
          event.preventDefault();
          onSelect();
        }}
        aria-label={`View ${restaurant.name}, rated ${restaurant.rating}`}
      >
        <div className="restaurant-image-wrap">
          <img
            className="restaurant-image"
            src={restaurant.image}
            alt={`${restaurant.cuisine} from ${restaurant.name}`}
            loading="lazy"
          />
          <span className="restaurant-offer">{restaurant.offer}</span>
        </div>
        <div className="restaurant-info">
          <div className="restaurant-title-row">
            <h3>{restaurant.name}</h3>
            <span className="rating-badge">
              <span aria-hidden="true">★</span> {restaurant.rating}
            </span>
          </div>
          <p className="restaurant-cuisine">{restaurant.cuisine}</p>
          <div className="restaurant-meta">
            <span>
              <svg viewBox="0 0 20 20" aria-hidden="true">
                <circle cx="10" cy="10" r="7" />
                <path d="M10 6v4l2.5 1.5" />
              </svg>
              {restaurant.deliveryTime}
            </span>
            <i aria-hidden="true" />
            <span>{restaurant.priceForTwo}</span>
          </div>
        </div>
      </a>
      <button
        className={`favorite-button${isFavorite ? " is-favorite" : ""}`}
        type="button"
        onClick={toggleFavorite}
        aria-pressed={isFavorite}
        aria-label={
          isFavorite
            ? `Remove ${restaurant.name} from wishlist`
            : `Add ${restaurant.name} to wishlist`
        }
        title={isFavorite ? "Remove from wishlist" : "Add to wishlist"}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21.2l7.8-7.7a5.5 5.5 0 0 0 1-8.9Z" />
        </svg>
      </button>
    </div>
  );
}
