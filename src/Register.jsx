import { useState } from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import "./Register.css";

function Register() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);

  let registerLogics = (userdata) => {
    // get the users from local storage
    let users = JSON.parse(localStorage.getItem("users")) || [];

    if (users.some((user) => user.email === userdata.email)) {
      toast.error("An account with this email already exists.");
      return;
    }

    //add the users to exisintg array
    users.push(userdata);

    //set the data to localstorge.
    localStorage.setItem("users", JSON.stringify(users));
    toast.success("Registration successful! Please sign in.");
    reset();
    navigate("/login");
  };

  return (
    <div className="auth-page register-page">
      <div className="auth-card register-card">
        <span className="auth-badge">
          <svg className="auth-badge-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
            <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="9" cy="7" r="4" />
            <path d="M19 8v6M22 11h-6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          NEW MEMBER
        </span>

        <h1>
          Create <span className="auth-heading-accent">Account</span>
        </h1>
        <p className="auth-subtitle register-subtitle">
          Join now for fresh groceries delivered in minutes.
        </p>

        <form className="auth-form register-form" onSubmit={handleSubmit(registerLogics)} noValidate>
          <div className="auth-field">
            <label htmlFor="register-name">USERNAME</label>
            <input
              id="register-name"
              type="text"
              placeholder="Enter username"
              autoComplete="username"
              aria-invalid={errors.name ? "true" : undefined}
              {...register("name", { required: "Username is required" })}
            />
            {errors.name && (
              <span className="auth-error" role="alert">
                {errors.name.message}
              </span>
            )}
          </div>

          <div className="auth-field">
            <label htmlFor="register-email">EMAIL</label>
            <input
              id="register-email"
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
            <label htmlFor="register-phone">PHONE NUMBER</label>
            <input
              id="register-phone"
              type="tel"
              inputMode="numeric"
              placeholder="Enter phone number"
              autoComplete="tel"
              aria-invalid={errors.phone ? "true" : undefined}
              {...register("phone", { required: "Phone number is required" })}
            />
            {errors.phone && (
              <span className="auth-error" role="alert">
                {errors.phone.message}
              </span>
            )}
          </div>

          <div className="auth-field">
            <label htmlFor="register-password">PASSWORD</label>
            <div className="password-input-wrap">
              <input
                id="register-password"
                type={showPassword ? "text" : "password"}
                placeholder="Create password"
                autoComplete="new-password"
                aria-invalid={errors.password ? "true" : undefined}
                {...register("password", {
                  required: "Password is required",
                  minLength: {
                    value: 6,
                    message: "Password must be at least 6 characters",
                  },
                })}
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

          <button type="submit" className="auth-submit-btn register-submit-btn">
            CREATE ACCOUNT
          </button>
        </form>

        <p className="auth-switch">
          Already have an account? <Link to="/login">Sign In</Link>
        </p>
      </div>
    </div>
  );
}

export default Register;
