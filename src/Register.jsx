
import React from "react";

// Import useForm to handle form data and validation
import { useForm } from "react-hook-form";

// Import useNavigate and Link to navigate between pages
import { useNavigate, Link } from "react-router-dom";

// Import CSS file
import "./Register.css";

function Register() {

  // useForm manages form data, validation and errors
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors }
  } = useForm({
    mode: "onBlur"
  });

  // Used to navigate between pages
  let navigate = useNavigate();

  // Function to execute registration logic
  let registerLogics = (userdata) => {

    // Get existing users from local storage
    let users = JSON.parse(localStorage.getItem("users")) || [];

    // Check whether email is already registered
    let existingUser = users.find(
      (user) => user.email === userdata.email
    );

    if (existingUser) {
      alert("Email is already registered!");
      return;
    }

    // Add new user details to the users array
    users.push(userdata);

    // Save updated users array in local storage
    localStorage.setItem("users", JSON.stringify(users));

    // Display registration success message
    alert("Registration successful!");

    // Clear all form fields
    reset();

    // Navigate to Login page
    navigate("/login");
  };

  return (

    // Main registration container
    <div className="register-container">

      {/* Registration form */}
      <form onSubmit={handleSubmit(registerLogics)}>

        {/* FOODIE heading */}
        <h1 className="register-logo">FOODIE.</h1>

        {/* Welcome heading */}
        <h2>Welcome to FOODIE!</h2>

        {/* Subtitle */}
        <p className="register-subtitle">
          Create your account and enjoy delicious food 🍔
        </p>

        {/* Username field */}
        <label>Full Name</label>

        <input
          type="text"
          placeholder="Enter User name"
          {...register("name", {
            required: "Name is required!",
            minLength: {
              value: 3,
              message: "Name must contain at least 3 characters!"
            },
            maxLength: {
              value: 20,
              message: "Name cannot exceed 20 characters!"
            },
            pattern: {
              value: /^[A-Za-z ]+$/,
              message: "Name should contain only letters!"
            }
          })}
        />

        {/* Display name validation error */}
        {errors.name && (
          <p className="error-message">{errors.name.message}</p>
        )}

        {/* Email field */}
        <label>Email Address</label>

        <input
          type="email"
          placeholder="Enter Email Address"
          {...register("email", {
            required: "Email is required!",
            pattern: {
              value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
              message: "Enter a valid email address!"
            }
          })}
        />

        {/* Display email validation error */}
        {errors.email && (
          <p className="error-message">{errors.email.message}</p>
        )}

        {/* Password field */}
        <label>Password</label>

        <input
          type="password"
          placeholder="Enter Password"
          {...register("password", {
            required: "Password is required!",
            minLength: {
              value: 8,
              message: "Password must contain at least 8 characters!"
            },
            pattern: {
              value: /^(?=.*[A-Za-z])(?=.*\d).+$/,
              message: "Password must contain at least one letter and one number!"
            }
          })}
        />

        {/* Display password validation error */}
        {errors.password && (
          <p className="error-message">{errors.password.message}</p>
        )}

        {/* Phone number field */}
        <label>Phone Number</label>

        <input
          type="tel"
          placeholder="Enter Phone Number"
          {...register("phone", {
            required: "Phone number is required!",
            pattern: {
              value: /^[6-9]\d{9}$/,
              message: "Enter a valid 10-digit Indian mobile number!"
            }
          })}
        />

        {/* Display phone validation error */}
        {errors.phone && (
          <p className="error-message">{errors.phone.message}</p>
        )}

        {/* Register button */}
        <button type="submit">
          REGISTER
        </button>

        {/* Login link for existing users */}
        <p className="register-login">
          Already have an account?
          <Link to="/login"> Login Here</Link>
        </p>

      </form>

    </div>
  );
}

// Export Register component
export default Register;