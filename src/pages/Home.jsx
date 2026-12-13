import { useEffect, useState } from "react";
import AuthPage from "../components/AuthPage.jsx";
import CartCheckout from "../components/CartCheckout.jsx";
import Categories from "../components/Categories.jsx";
import Footer from "../components/Footer.jsx";
import Hero from "../components/Hero.jsx";
import Navbar from "../components/Navbar.jsx";
import Offers from "../components/Offers.jsx";
import RestaurantMenu from "../components/RestaurantMenu.jsx";
import RestaurantList from "../components/RestaurantList.jsx";
import Wishlist from "../components/Wishlist.jsx";
import { menuItems } from "../data/menu.js";
import { restaurants } from "../data/restaurants.js";
import "../styles/Home.css";

export default function Home() {
  const [path, setPath] = useState(window.location.pathname);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [cart, setCart] = useState([]);
  const [order, setOrder] = useState(null);
  const [favorites, setFavorites] = useState(() => {
    try {
      return JSON.parse(window.localStorage.getItem("byte-bites-wishlist")) || [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    const handlePopState = () => setPath(window.location.pathname);
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  useEffect(() => {
    document.title = path === "/signup"
      ? "Sign up | Byte Bites"
      : path === "/login"
        ? "Log in | Byte Bites"
        : path === "/wishlist"
          ? "Wishlist | Byte Bites"
        : "Byte Bites — Good food, good mood";
  }, [path]);

  useEffect(() => {
    window.localStorage.setItem("byte-bites-wishlist", JSON.stringify(favorites));
  }, [favorites]);

  function navigate(nextPath, sectionId) {
    if (window.location.pathname !== nextPath) {
      window.history.pushState({}, "", nextPath);
    }
    setPath(nextPath);
    setOrder(null);
    window.scrollTo(0, 0);
    if (sectionId) {
      window.requestAnimationFrame(() => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" });
      });
    }
  }

  function addItem(itemId) {
    setCart((current) => {
      const existing = current.find((item) => item.itemId === itemId);
      return existing
        ? current.map((item) =>
            item.itemId === itemId
              ? { ...item, quantity: item.quantity + 1 }
              : item,
          )
        : [...current, { itemId, quantity: 1 }];
    });
  }

  function changeQuantity(itemId, amount) {
    setCart((current) =>
      current
        .map((item) =>
          item.itemId === itemId
            ? { ...item, quantity: item.quantity + amount }
            : item,
        )
        .filter((item) => item.quantity > 0),
    );
  }

  function toggleFavorite(restaurantId) {
    setFavorites((current) =>
      current.includes(restaurantId)
        ? current.filter((id) => id !== restaurantId)
        : [...current, restaurantId],
    );
  }

  const quantities = Object.fromEntries(
    cart.map(({ itemId, quantity }) => [itemId, quantity]),
  );
  const cartItems = cart
    .map(({ itemId, quantity }) => {
      const item = menuItems.find((menuItem) => menuItem.id === itemId);
      return item ? { ...item, quantity } : null;
    })
    .filter(Boolean);
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const menuMatch = path.match(/^\/menu\/([^/]+)$/);
  const selectedRestaurant = menuMatch
    ? restaurants.find((restaurant) => restaurant.id === menuMatch[1])
    : null;

  return (
    <>
      <Navbar
        cartCount={cartCount}
        wishlistCount={favorites.length}
        onNavigate={navigate}
      />
      {path === "/login" || path === "/signup" ? (
        <AuthPage
          mode={path.slice(1)}
          onNavigate={navigate}
        />
      ) : path === "/cart" ? (
        <>
          <CartCheckout
            items={cartItems}
            onChangeQuantity={changeQuantity}
            onNavigate={navigate}
            onPlaceOrder={(total) => {
              setOrder({ id: String(Date.now()).slice(-6), total });
              setCart([]);
            }}
            order={order}
          />
          <Footer onNavigate={navigate} />
        </>
      ) : path === "/wishlist" ? (
        <>
          <Wishlist
            restaurants={restaurants.filter((restaurant) =>
              favorites.includes(restaurant.id),
            )}
            favorites={favorites}
            onToggleFavorite={toggleFavorite}
            onSelectRestaurant={(id) => navigate(`/menu/${id}`)}
            onNavigate={navigate}
          />
          <Footer onNavigate={navigate} />
        </>
      ) : selectedRestaurant ? (
        <>
          <RestaurantMenu
            items={menuItems.filter(
              (item) => item.restaurantId === selectedRestaurant.id,
            )}
            onAdd={addItem}
            onChangeQuantity={changeQuantity}
            onNavigate={navigate}
            quantities={quantities}
            restaurant={selectedRestaurant}
          />
          <Footer onNavigate={navigate} />
        </>
      ) : (
        <>
          <main>
            <Hero searchTerm={searchTerm} onSearch={setSearchTerm} />
            <Categories
              selectedCategory={selectedCategory}
              onSelectCategory={setSelectedCategory}
            />
            <RestaurantList
              onSelectRestaurant={(id) => navigate(`/menu/${id}`)}
              restaurants={restaurants}
              searchTerm={searchTerm}
              selectedCategory={selectedCategory}
              favorites={favorites}
              onToggleFavorite={toggleFavorite}
            />
            <Offers />
          </main>
          <Footer onNavigate={navigate} />
        </>
      )}
    </>
  );
}
