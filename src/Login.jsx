import { useState } from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import "./Login.css";

function Login() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);

  let loginLogics = (loginData) => {
    const registeredUsers = JSON.parse(localStorage.getItem("users")) || [];

    // Check the login data present in registered users or not
    const validUser = registeredUsers.find(
      (user) =>
        user.email === loginData.email && user.password === loginData.password,
    );

    if (validUser) {
      localStorage.setItem("loggedInUser", JSON.stringify(validUser));
      window.dispatchEvent(new Event("authChange"));
      toast.success(`Welcome back, ${validUser.name || validUser.email}!`);
      navigate("/veg");
    } else {
      toast.error("Invalid email or password. Please check and try again.");
    }
  };

  return (
    <div className="auth-page login-page">
      <div className="auth-card login-card">
        <span className="auth-badge">
          <svg className="auth-badge-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
            <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4" strokeLinecap="round" strokeLinejoin="round" />
            <path d="m10 17 5-5-5-5M15 12H3" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          MEMBER ACCESS
        </span>

        <h1>
          Welcome <span className="auth-heading-accent">Back</span>
        </h1>
        <p className="auth-subtitle login-subtitle">
          Sign in to continue your fresh grocery order.
        </p>

        <form className="auth-form login-form" onSubmit={handleSubmit(loginLogics)} noValidate>
          <div className="auth-field">
            <label htmlFor="login-email">EMAIL</label>
            <input
              id="login-email"
              type="email"
              placeholder="Enter email address"
              autoComplete="email"
              autoCorrect="off"
              autoCapitalize="none"
              spellCheck={false}
              aria-invalid={errors.email ? "true" : undefined}
              {...register("email", { required: "Email is required" })}
            />
            {errors.email && (
              <span className="auth-error" role="alert">
                {errors.email.message}
              </span>
            )}
          </div>

          <div className="auth-field">
            <label htmlFor="login-password">PASSWORD</label>
            <div className="password-input-wrap">
              <input
                id="login-password"
                type={showPassword ? "text" : "password"}
                placeholder="Enter password"
                autoComplete="current-password"
                aria-invalid={errors.password ? "true" : undefined}
                {...register("password", { required: "Password is required" })}
              />
              <button
                type="button"
                className="password-toggle"
                aria-pressed={showPassword}
                aria-label={showPassword ? "Hide password" : "Show password"}
                onClick={() => setShowPassword((prev) => !prev)}
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>
            {errors.password && (
              <span className="auth-error" role="alert">
                {errors.password.message}
              </span>
            )}
          </div>

          <button type="submit" className="auth-submit-btn login-submit-btn">
            SIGN IN
          </button>
        </form>

        <p className="auth-switch">
          Don&apos;t have an account? <Link to="/register">Sign Up</Link>
        </p>
      </div>
    </div>
  );
}

export default Login;
