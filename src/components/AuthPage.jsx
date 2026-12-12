import { useState } from "react";

export default function AuthPage({ mode, onNavigate }) {
  const isSignup = mode === "signup";
  const [message, setMessage] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const password = form.elements.password.value;

    if (isSignup && password !== form.elements.confirmPassword.value) {
      setMessage("Your passwords don't match. Please check and try again.");
      return;
    }

    setMessage(
      isSignup
        ? "Your sign-up form is ready. Connect an authentication service to create your account."
        : "Login is ready to connect. Add an authentication service to sign in securely.",
    );
  }

  return (
    <main className="auth-page page-shell">
      <section className="auth-card" aria-labelledby="auth-title">
        <div className="auth-mark" aria-hidden="true">B</div>
        <p className="section-kicker">GOOD FOOD STARTS HERE</p>
        <h1 id="auth-title">{isSignup ? "Create your account" : "Welcome back"}</h1>
        <p className="auth-description">
          {isSignup
            ? "Sign up to save your favorites and make your next order a breeze."
            : "Log in to pick up where your cravings left off."}
        </p>
        <form className="auth-form" onSubmit={handleSubmit}>
          {isSignup && (
            <label>
              Full name
              <input
                autoComplete="name"
                name="name"
                placeholder="Your name"
                required
              />
            </label>
          )}
          <label>
            Email address
            <input
              autoComplete="email"
              name="email"
              placeholder="you@example.com"
              required
              type="email"
            />
          </label>
          <label>
            Password
            <input
              autoComplete={isSignup ? "new-password" : "current-password"}
              minLength="8"
              name="password"
              placeholder="At least 8 characters"
              required
              type="password"
            />
          </label>
          {isSignup && (
            <label>
              Confirm password
              <input
                autoComplete="new-password"
                minLength="8"
                name="confirmPassword"
                placeholder="Enter your password again"
                required
                type="password"
              />
            </label>
          )}
          {message && (
            <p className="auth-message" role="status">
              {message}
            </p>
          )}
          <button className="action-button auth-submit" type="submit">
            {isSignup ? "Create account" : "Log in"}
          </button>
        </form>
        <p className="auth-switch">
          {isSignup ? "Already have an account?" : "New to Byte Bites?"}{" "}
          <button
            className="inline-link"
            onClick={() => onNavigate(isSignup ? "/login" : "/signup")}
            type="button"
          >
            {isSignup ? "Log in" : "Create an account"}
          </button>
        </p>
        <p className="demo-disclaimer">
          Demo storefront only. Your credentials are not sent or stored.
        </p>
      </section>
    </main>
  );
}
