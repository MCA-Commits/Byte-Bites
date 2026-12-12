const menuImage =
  "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=700&q=85";

const dishesByRestaurant = {
  "spice-route": [
    ["spice-biryani", "Hyderabadi dum biryani", "Fragrant basmati rice, slow-cooked spices, and raita.", 289, "Biryani"],
    ["spice-paneer", "Paneer tikka masala", "Charred paneer in a creamy tomato gravy.", 249, "North Indian"],
    ["spice-samosa", "Crispy samosa duo", "Golden pastry filled with spiced potato.", 99, "Starters"],
  ],
  "dough-and-co": [
    ["dough-margherita", "Classic margherita", "Stone-baked pizza with basil and mozzarella.", 299, "Pizza"],
    ["dough-pesto", "Pesto garden pizza", "Basil pesto, roasted peppers, and fresh greens.", 369, "Pizza"],
    ["dough-garlic", "Cheesy garlic bread", "Toasted bread with garlic butter and herbs.", 149, "Sides"],
  ],
  "bun-believable": [
    ["bun-classic", "The classic smash", "Double smashed patty, cheddar, and house sauce.", 279, "Burgers"],
    ["bun-crispy", "Crispy chick'n burger", "Crunchy plant-based patty with slaw.", 249, "Burgers"],
    ["bun-fries", "Loaded masala fries", "Crispy fries tossed in our signature spice mix.", 139, "Sides"],
  ],
  "madras-tiffin": [
    ["madras-masala", "Masala dosa", "Crisp rice crepe with potato masala and chutneys.", 179, "South Indian"],
    ["madras-idli", "Steamed idli plate", "Soft idlis served with sambar and fresh chutney.", 129, "South Indian"],
    ["madras-vada", "Medu vada", "Crisp lentil fritters with coconut chutney.", 119, "Starters"],
  ],
  "wok-this-way": [
    ["wok-noodles", "Chilli garlic noodles", "Wok-tossed noodles with vegetables and garlic.", 229, "Chinese"],
    ["wok-rice", "Schezwan fried rice", "Smoky fried rice with house-made Schezwan sauce.", 239, "Chinese"],
    ["wok-dumplings", "Veg dim sum", "Steamed dumplings with ginger-soy dip.", 199, "Starters"],
  ],
  "sugar-and-soul": [
    ["sugar-brownie", "Warm fudge brownie", "Rich chocolate brownie with a soft centre.", 159, "Desserts"],
    ["sugar-cheesecake", "Strawberry cheesecake", "Creamy baked cheesecake with berry compote.", 219, "Desserts"],
    ["sugar-cookie", "Chocolate chip cookie", "A chunky, freshly baked classic.", 99, "Bakery"],
  ],
};

export const menuItems = Object.entries(dishesByRestaurant).flatMap(
  ([restaurantId, dishes]) =>
    dishes.map(([id, name, description, price, category]) => ({
      id,
      restaurantId,
      name,
      description,
      price,
      category,
      image: menuImage,
    })),
);
