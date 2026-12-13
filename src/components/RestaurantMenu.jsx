import { useState } from "react";

export default function RestaurantMenu({
  restaurant,
  items,
  quantities,
  onAdd,
  onChangeQuantity,
  onNavigate,
}) {
  const [menuSearch, setMenuSearch] = useState("");
  const normalizedSearch = menuSearch.trim().toLowerCase();
  const filteredItems = items.filter((item) =>
    [item.name, item.category, item.description]
      .join(" ")
      .toLowerCase()
      .includes(normalizedSearch),
  );

  return (
    <main className="page-shell app-page">
      <button className="back-link" onClick={() => onNavigate("/")} type="button">
        ← All restaurants
      </button>
      <section className="menu-heading">
        <div>
          <p className="section-kicker">{restaurant.cuisine}</p>
          <h1>{restaurant.name}</h1>
          <p>{restaurant.deliveryTime} · {restaurant.priceForTwo}</p>
        </div>
        <div className="menu-rating">★ {restaurant.rating} <span>Top rated</span></div>
      </section>
      <div className="menu-title-row">
        <div>
          <p className="section-kicker">MADE FRESH FOR YOU</p>
          <h2>Our menu</h2>
        </div>
        <button
          className="action-button menu-cart-link"
          onClick={() => onNavigate("/cart")}
          type="button"
        >
          View cart
        </button>
      </div>
      <label className="menu-search">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="10.8" cy="10.8" r="6.8" />
          <path d="m16 16 4.5 4.5" />
        </svg>
        <input
          type="search"
          value={menuSearch}
          onChange={(event) => setMenuSearch(event.target.value)}
          placeholder="Search dishes or categories"
          aria-label="Search dishes or categories"
        />
        {menuSearch && (
          <button
            className="menu-search-clear"
            type="button"
            onClick={() => setMenuSearch("")}
            aria-label="Clear dish search"
          >
            Clear
          </button>
        )}
      </label>
      {filteredItems.length ? (
        <section className="menu-list" aria-label={`${restaurant.name} menu`}>
          {filteredItems.map((item) => {
            const quantity = quantities[item.id] || 0;
            return (
              <article className="menu-item" key={item.id}>
                <img src={item.image} alt="" loading="lazy" />
                <div className="menu-item-copy">
                  <span className="menu-category">{item.category}</span>
                  <h3>{item.name}</h3>
                  <p>{item.description}</p>
                  <strong>₹{item.price}</strong>
                </div>
                {quantity === 0 ? (
                  <button
                    className="add-button"
                    onClick={() => onAdd(item.id)}
                    type="button"
                  >
                    Add
                  </button>
                ) : (
                  <div className="quantity-control" aria-label={`${item.name} quantity`}>
                    <button
                      aria-label={`Remove one ${item.name}`}
                      onClick={() => onChangeQuantity(item.id, -1)}
                      type="button"
                    >
                      −
                    </button>
                    <span>{quantity}</span>
                    <button
                      aria-label={`Add one ${item.name}`}
                      onClick={() => onChangeQuantity(item.id, 1)}
                      type="button"
                    >
                      +
                    </button>
                  </div>
                )}
              </article>
            );
          })}
        </section>
      ) : (
        <section className="empty-results menu-empty-results" aria-live="polite">
          <span aria-hidden="true">⌕</span>
          <h3>No dishes found</h3>
          <p>Try a different dish name or category.</p>
        </section>
      )}
    </main>
  );
}
