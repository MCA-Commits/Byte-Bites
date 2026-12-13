import { useState } from "react";

export default function AuthPage({ mode, onNavigate }) {
  const isSignup = mode === "signup";
  const [message, setMessage] = useState("");
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);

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
        <form
          className="auth-form"
          onChange={() => setMessage("")}
          onSubmit={handleSubmit}
        >
          {isSignup && (
            <label>
              Full name
              <input
                autoCapitalize="words"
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
              autoCapitalize="none"
              autoComplete="email"
              autoCorrect="off"
              name="email"
              placeholder="you@example.com"
              required
              type="email"
            />
          </label>
          <label>
            Password
            <div className="auth-password-field">
              <input
                autoCapitalize="none"
                autoComplete={isSignup ? "new-password" : "current-password"}
                minLength="8"
                name="password"
                placeholder="At least 8 characters"
                required
                type={isPasswordVisible ? "text" : "password"}
              />
              <button
                className="password-visibility-toggle"
                type="button"
                aria-label={isPasswordVisible ? "Hide password" : "Show password"}
                aria-pressed={isPasswordVisible}
                onClick={() => setIsPasswordVisible((visible) => !visible)}
              >
                {isPasswordVisible ? "Hide" : "Show"}
              </button>
            </div>
          </label>
          {isSignup && (
            <label>
              Confirm password
              <input
                autoCapitalize="none"
                autoComplete="new-password"
                minLength="8"
                name="confirmPassword"
                placeholder="Enter your password again"
                required
                type="password"
              />
            </label>
          )}
          {!isSignup && (
            <div className="auth-options">
              <label className="remember-choice">
                <input name="rememberMe" type="checkbox" />
                <span>Remember me</span>
              </label>
              <button
                className="inline-link"
                onClick={() =>
                  setMessage("Password recovery isn't available in this demo yet.")
                }
                type="button"
              >
                Forgot password?
              </button>
            </div>
          )}
          {message && (
            <p className="auth-message" role="status">
              {message}
            </p>
          )}
          <button className="action-button auth-submit" type="submit">
            {isSignup ? "Create account" : "Log in"}
          </button>
          {!isSignup && (
            <>
              <div className="auth-divider"><span>or</span></div>
              <button
                className="auth-google-button"
                onClick={() => setMessage("Google sign-in isn't configured in this demo yet.")}
                type="button"
              >
                Continue with Google
              </button>
            </>
          )}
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
          Demo only: authentication isn't connected, and credentials or
          remembered sessions aren't stored.
        </p>
      </section>
    </main>
  );
}
