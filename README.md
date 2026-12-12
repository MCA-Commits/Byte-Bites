Byte Bites is an online food ordering web application intended to let users explore restaurants, browse menus, add food items to their cart, place orders, and track order status.

## Login page

The current repository contains a standalone FoodieHub login UI in `Frontend/index.html`, with styles in `Frontend/styles.css` and form behavior in `Frontend/app.js`. Open `Frontend/index.html` with Live Server; no build step or dependencies are required.

The login form validates its required email and password fields in the browser. Authentication is intentionally not simulated. To connect a backend, set the form's `data-login-endpoint` in `Frontend/index.html` to the login API URL and set `data-home-url` to the actual home-page route. The endpoint should accept a JSON body containing `email`, `password`, and `rememberMe`, establish the authenticated session, and return a successful HTTP status only after authentication succeeds.

Google sign-in and account registration are not configured. The Google button and password-recovery link show an explanatory message, and `Frontend/register.html` is a registration placeholder until those flows are available.
