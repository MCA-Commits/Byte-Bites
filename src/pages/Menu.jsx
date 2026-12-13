import { useMemo, useState } from "react";
import Navbar from "../components/Navbar.jsx";

const categories = [
  "All",
  "Biryani",
  "Pizza",
  "Burger",
  "South Indian",
  "Chinese",
  "Desserts",
  "Indian Curries",
  "Salads",
  "Japanese",
  "Breakfast",
  "Drinks"
];

const dishes = [
  {
    id: 1,
    name: "Hyderabadi Dum Biryani",
    category: "Biryani",
    price: 289,
    rating: 4.8,
    description: "Fragrant basmati rice, slow-cooked with spices and tender chicken.",
    image: "https://images.unsplash.com/photo-1633945274405-b6c8069047b0?auto=format&fit=crop&w=900&q=85",
    tag: "Bestseller"
  },
  {
    id: 2,
    name: "Margherita Pizza",
    category: "Pizza",
    price: 249,
    rating: 4.6,
    description: "Stone-baked crust, fresh mozzarella, basil and tomato sauce.",
    image: "https://images.unsplash.com/photo-1579751626657-72bc17010498?auto=format&fit=crop&w=900&q=85",
    tag: "Veg"
  },
  {
    id: 3,
    name: "Classic Smash Burger",
    category: "Burger",
    price: 219,
    rating: 4.7,
    description: "Juicy smashed patty, cheddar, crisp lettuce and house sauce.",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=900&q=85",
    tag: "Popular"
  },
  {
    id: 4,
    name: "Masala Dosa",
    category: "South Indian",
    price: 159,
    rating: 4.8,
    description: "Golden, crisp dosa filled with spiced potato and served with chutneys.",
    image: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=900&q=85",
    tag: "Veg"
  },
  {
    id: 5,
    name: "Chilli Garlic Noodles",
    category: "Chinese",
    price: 199,
    rating: 4.5,
    description: "Wok-tossed noodles with crunchy vegetables and a garlic kick.",
    image: "https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&w=900&q=85",
    tag: "Spicy"
  },
  {
    id: 6,
    name: "Chocolate Lava Cake",
    category: "Desserts",
    price: 149,
    rating: 4.9,
    description: "Warm chocolate cake with a rich, gooey molten center.",
    image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=900&q=85",
    tag: "Sweet treat"
  },
  {
    id: 7,
    name: "Paneer Tikka Biryani",
    category: "Biryani",
    price: 259,
    rating: 4.6,
    description: "Smoky paneer tikka layered with aromatic rice and mint.",
    image: "https://images.unsplash.com/photo-1633945274405-b6c8069047b0?auto=format&fit=crop&w=900&q=85",
    tag: "Veg"
  },
  {
    id: 8,
    name: "Garden Veggie Pizza",
    category: "Pizza",
    price: 279,
    rating: 4.5,
    description: "Bell peppers, olives, mushrooms and cheese on a crisp base.",
    image: "https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?auto=format&fit=crop&w=900&q=85",
    tag: "Veg"
  },
  {
    id: 9,
    name: "Crispy Chicken Burger",
    category: "Burger",
    price: 239,
    rating: 4.7,
    description: "Crunchy chicken, tangy slaw and creamy pepper mayo.",
    image: "https://images.unsplash.com/photo-1606755962773-d324e0a13086?auto=format&fit=crop&w=900&q=85",
    tag: "Popular"
  },
  {
    id: 10,
    name: "Idli & Sambar",
    category: "South Indian",
    price: 129,
    rating: 4.6,
    description: "Soft steamed idlis with comforting sambar and fresh chutney.",
    image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=900&q=85",
    tag: "Veg"
  },
  {
    id: 11,
    name: "Veg Hakka Noodles",
    category: "Chinese",
    price: 189,
    rating: 4.4,
    description: "Classic wok-fried noodles with garden vegetables and soy.",
    image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=900&q=85",
    tag: "Veg"
  },
  {
    id: 12,
    name: "New York Cheesecake",
    category: "Desserts",
    price: 179,
    rating: 4.8,
    description: "Silky baked cheesecake on a buttery biscuit base.",
    image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=900&q=85",
    tag: "Bestseller"
  },
  {
    id: 13,
    name: "Tandoori Chicken Biryani",
    category: "Biryani",
    price: 319,
    rating: 4.7,
    description: "Smoky tandoori chicken meets saffron rice and warming spices.",
    image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=900&q=85",
    tag: "Chef's pick"
  },
  {
    id: 14,
    name: "Gulab Jamun",
    category: "Desserts",
    price: 99,
    rating: 4.7,
    description: "Soft, golden milk dumplings soaked in fragrant sugar syrup.",
    image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=900&q=85",
    tag: "Sweet treat"
  },
  {
    id: 15,
    name: "Paneer Butter Masala",
    category: "Indian Curries",
    price: 239,
    rating: 4.8,
    description: "Soft paneer in a creamy tomato gravy with warming spices.",
    image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=900&q=85",
    tag: "Veg"
  },
  {
    id: 16,
    name: "Tandoori Chicken Tikka",
    category: "Indian Curries",
    price: 269,
    rating: 4.7,
    description: "Smoky, yogurt-marinated chicken grilled with Indian spices.",
    image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&w=900&q=85",
    tag: "Chef's pick"
  },
  {
    id: 17,
    name: "Garden Fresh Salad",
    category: "Salads",
    price: 179,
    rating: 4.5,
    description: "Crisp greens, cherry tomatoes, cucumber and a light dressing.",
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=900&q=85",
    tag: "Fresh"
  },
  {
    id: 18,
    name: "California Sushi Roll",
    category: "Japanese",
    price: 329,
    rating: 4.6,
    description: "A colorful sushi roll with avocado, cucumber and crisp vegetables.",
    image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=900&q=85",
    tag: "Popular"
  },
  {
    id: 19,
    name: "Blueberry Pancakes",
    category: "Breakfast",
    price: 199,
    rating: 4.8,
    description: "Fluffy pancakes topped with blueberries and maple syrup.",
    image: "https://images.unsplash.com/photo-1528207776546-365bb710ee93?auto=format&fit=crop&w=900&q=85",
    tag: "Sweet treat"
  },
  {
    id: 20,
    name: "Mango Smoothie",
    category: "Drinks",
    price: 129,
    rating: 4.7,
    description: "A cool, creamy mango blend made for a refreshing break.",
    image: "https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=900&q=85",
    tag: "Refreshing"
  }
];

const rupees = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0
});

export default function Menu() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);

  const visibleDishes = useMemo(() => {
    const query = search.trim().toLowerCase();
    return dishes.filter((dish) => {
      const matchesCategory = activeCategory === "All" || dish.category === activeCategory;
      const matchesSearch = !query
        || dish.name.toLowerCase().includes(query)
        || dish.description.toLowerCase().includes(query)
        || dish.category.toLowerCase().includes(query);
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, search]);

  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);
  const cartTotal = cart.reduce((total, item) => total + item.price * item.quantity, 0);

  function addToCart(dish) {
    setCart((currentCart) => {
      const existingItem = currentCart.find((item) => item.id === dish.id);
      if (existingItem) {
        return currentCart.map((item) => (
          item.id === dish.id ? { ...item, quantity: item.quantity + 1 } : item
        ));
      }
      return [...currentCart, { ...dish, quantity: 1 }];
    });
  }

  function removeFromCart(dishId) {
    setCart((currentCart) => currentCart.filter((item) => item.id !== dishId));
  }

  return (
    <>
      <Navbar cartCount={cartCount} onCartClick={() => setCartOpen(true)} />
      <main>
        <section className="hero" id="home">
          <div className="hero-glow hero-glow-one" aria-hidden="true" />
          <div className="hero-glow hero-glow-two" aria-hidden="true" />
          <div className="page-container hero-content">
            <div className="hero-copy">
              <span className="hero-kicker"><span aria-hidden="true">✦</span> GOOD FOOD, GOOD MOOD</span>
              <h1>Your next favorite<br />meal is <span>right here.</span></h1>
              <p>Cravings don&apos;t wait. Discover fresh local favorites, made with love and delivered to your door.</p>
              <a className="hero-cta" href="#menu">Explore the menu <span aria-hidden="true">↓</span></a>
            </div>
            <div className="hero-visual" aria-hidden="true">
              <div className="hero-orbit">
                <img
                  src="https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=900&q=90"
                  alt=""
                />
              </div>
              <div className="hero-note">
                <span className="hero-note-star">★</span>
                <span><strong>4.9 / 5</strong><small>loved by foodies</small></span>
              </div>
              <span className="hero-sparkle sparkle-one">✦</span>
              <span className="hero-sparkle sparkle-two">✳</span>
            </div>
          </div>
          <div className="hero-bottom page-container">
            <span>Freshly made, always.</span>
            <span><i /> Fast delivery <b>·</b> Big flavors <b>·</b> Happy plates</span>
          </div>
        </section>

        <section className="menu-section page-container" id="menu">
          <div className="section-heading">
            <div>
              <span className="eyebrow">MADE FOR YOUR CRAVINGS</span>
              <h2>Explore our menu<span>.</span></h2>
              <p>Something delicious for every kind of day.</p>
            </div>
            <label className="search-box">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="10.8" cy="10.8" r="6.8" />
                <path d="m16 16 4.4 4.4" />
              </svg>
              <input
                type="search"
                placeholder="Search for a dish..."
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                aria-label="Search menu"
              />
              {search && (
                <button className="clear-search" type="button" onClick={() => setSearch("")} aria-label="Clear search">
                  ×
                </button>
              )}
            </label>
          </div>

          <div className="category-list" role="group" aria-label="Filter by category">
            {categories.map((category) => (
              <button
                className={`category-chip${activeCategory === category ? " is-active" : ""}`}
                key={category}
                type="button"
                aria-pressed={activeCategory === category}
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="results-row">
            <p><strong>{visibleDishes.length} delicious picks</strong> <span>to make your day</span></p>
            <span className="delivery-promise"><span aria-hidden="true">◷</span> Ready in 25–35 min</span>
          </div>

          {visibleDishes.length > 0 ? (
            <div className="food-grid">
              {visibleDishes.map((dish) => (
                <article className="food-card" key={dish.id}>
                  <div className="food-image-wrap">
                    <img className="food-image" src={dish.image} alt={dish.name} loading="lazy" />
                    <span className="food-tag">{dish.tag}</span>
                    <span className="food-rating"><span aria-hidden="true">★</span> {dish.rating.toFixed(1)}</span>
                  </div>
                  <div className="food-card-content">
                    <div className="food-title-row">
                      <h3>{dish.name}</h3>
                      <span className="food-price">{rupees.format(dish.price)}</span>
                    </div>
                    <p className="food-description">{dish.description}</p>
                    <div className="food-card-footer">
                      <span className="food-category">{dish.category}</span>
                      <button className="add-button" type="button" onClick={() => addToCart(dish)}>
                        <span aria-hidden="true">+</span> Add to cart
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="empty-results">
              <span aria-hidden="true">🍽️</span>
              <h3>No dishes found just yet</h3>
              <p>Try another search or choose a different category.</p>
              <button type="button" onClick={() => {
                setSearch("");
                setActiveCategory("All");
              }}>Show all dishes</button>
            </div>
          )}
        </section>
      </main>

      <section className="about-section page-container" id="about">
        <div className="about-intro">
          <span className="eyebrow">ABOUT BYTE-BITES</span>
          <h2>Good food, thoughtfully brought together<span>.</span></h2>
          <p>
            Byte-Bites makes it easy to explore a menu full of familiar favorites
            and new things to try. Find something that suits your craving, then
            add your picks to the cart to see your order take shape.
          </p>
          <a className="about-cta" href="#menu">Explore the menu <span aria-hidden="true">→</span></a>
        </div>
        <div className="about-highlights">
          <article className="about-card">
            <span aria-hidden="true">01</span>
            <h3>Variety for every craving</h3>
            <p>Browse biryani, pizza, South Indian favorites, desserts, and more in one place.</p>
          </article>
          <article className="about-card">
            <span aria-hidden="true">02</span>
            <h3>Easy to explore</h3>
            <p>Search for a dish or filter by category to find what sounds good right now.</p>
          </article>
          <article className="about-card">
            <span aria-hidden="true">03</span>
            <h3>Your picks, all together</h3>
            <p>Add dishes to your cart and review item quantities and the running total.</p>
          </article>
        </div>
      </section>

      <footer className="site-footer">
        <div className="page-container footer-content">
          <a className="brand footer-brand" href="#home">
            <span className="brand-mark" aria-hidden="true">B</span>
            <span>Byte<span className="brand-accent">-Bites</span></span>
          </a>
          <p>Good food brings us together. Made with love, delivered with care.</p>
          <span>© 2026 Byte-Bites</span>
        </div>
      </footer>

      {cartOpen && (
        <div className="cart-overlay" onMouseDown={(event) => {
          if (event.target === event.currentTarget) setCartOpen(false);
        }}>
          <aside className="cart-panel" aria-label="Your shopping cart" aria-modal="true" role="dialog">
            <div className="cart-panel-header">
              <div>
                <span className="eyebrow">YOUR GOOD STUFF</span>
                <h2>Your cart <span>({cartCount})</span></h2>
              </div>
              <button className="cart-close" type="button" onClick={() => setCartOpen(false)} aria-label="Close cart">
                ×
              </button>
            </div>
            {cart.length > 0 ? (
              <>
                <div className="cart-items">
                  {cart.map((item) => (
                    <div className="cart-item" key={item.id}>
                      <img src={item.image} alt="" />
                      <div className="cart-item-info">
                        <h3>{item.name}</h3>
                        <p>{item.quantity} × {rupees.format(item.price)}</p>
                      </div>
                      <div className="cart-item-actions">
                        <strong>{rupees.format(item.price * item.quantity)}</strong>
                        <button type="button" onClick={() => removeFromCart(item.id)} aria-label={`Remove ${item.name} from cart`}>
                          Remove
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="cart-total">
                  <span>Total</span>
                  <strong>{rupees.format(cartTotal)}</strong>
                </div>
                <p className="cart-note">Taxes and delivery are calculated at checkout.</p>
              </>
            ) : (
              <div className="cart-empty">
                <span aria-hidden="true">🛍️</span>
                <h3>Your cart is hungry</h3>
                <p>Add something delicious and it&apos;ll show up here.</p>
                <button type="button" onClick={() => setCartOpen(false)}>Explore the menu</button>
              </div>
            )}
          </aside>
        </div>
      )}
    </>
  );
}
