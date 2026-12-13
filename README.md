Byte Bites is an online food ordering web application intended to let users explore restaurants, browse menus, add food items to their cart, place orders, and track order status.

## Menu page

The FoodieHub menu is a React application in `src/`, served from `menu.html` with Vite. Run `npm install` once, then `npm run dev` to open the menu. Run `npm run build` to create a production build in `dist/`.

## Login page

The standalone FoodieHub login UI remains in `index.html`, with styles in `styles.css` and form behavior in `app.js`. It is still available at the root URL.

The login form validates its required email and password fields in the browser. Authentication is intentionally not simulated. To connect a backend, set the form's `data-login-endpoint` in `index.html` to the login API URL and set `data-home-url` to the actual home-page route. The endpoint should accept a JSON body containing `email`, `password`, and `rememberMe`, establish the authenticated session, and return a successful HTTP status only after authentication succeeds.

Google sign-in and account registration are not configured. The Google button and password-recovery link show an explanatory message, and `register.html` is a registration placeholder until those flows are available.
