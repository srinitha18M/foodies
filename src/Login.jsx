
import React from "react";

// Import useForm to handle login form data
import { useForm } from "react-hook-form";

// Import useNavigate to move between pages
import { useNavigate } from "react-router-dom";

// Import CSS file for login page styling
import "./Login.css";

function Login({ setUser }) {

  // useForm provides methods to manage form data
  const { register, handleSubmit, reset } = useForm();

  // useNavigate is used for page navigation
  const navigate = useNavigate();

  // Function to check login details
  const loginLogics = (loginData) => {

    // Get registered users from local storage
    // If no users are available, take an empty array
    const registeredUsers =
      JSON.parse(localStorage.getItem("users")) || [];

    // Check whether entered email and password match
    // any registered user's details
    const validUser = registeredUsers.find(
      (user) =>
        user.email === loginData.email &&
        user.password === loginData.password
    );

    // Check whether the user details are valid
    if (validUser) {

      // Save logged-in user details in local storage
      localStorage.setItem(
        "loggedInUser",
        JSON.stringify(validUser)
      );

      // Update navbar immediately with logged-in user details
      setUser(validUser);

      // Display login success message
      alert("Login Successful!");

      // Clear the login form fields
      reset();

      // Navigate to Home page after successful login
      navigate("/home");

    } else {

      // Display error message if login details are incorrect
      alert("Invalid Email or Password!");

    }
  };

  return (

    // Main container for login page
    <div className="login-page">

      {/* Container for login form and content */}
      <div className="login-container">

        {/* Website logo */}
        <h1 className="login-logo">FOODIE.</h1>

        {/* Login page heading */}
        <h2>Welcome Back!</h2>

        {/* Welcome message */}
        <p>Login to continue your food journey 🍔</p>

        {/* Form to enter login details */}
        {/* handleSubmit calls loginLogics when form is submitted */}
        <form onSubmit={handleSubmit(loginLogics)}>

          {/* Email input section */}
          <div className="input-group">

            {/* Email label */}
            <label>Email Address</label>

            {/* Input field for email */}
            <input
              type="email"
              placeholder="Enter your email"
              {...register("email", { required: true })}
            />

          </div>

          {/* Password input section */}
          <div className="input-group">

            {/* Password label */}
            <label>Password</label>

            {/* Input field for password */}
            <input
              type="password"
              placeholder="Enter your password"
              {...register("password", { required: true })}
            />

          </div>

          {/* Button to submit login form */}
          <button type="submit" className="login-btn">
            LOGIN
          </button>

        </form>

        {/* Footer section for new users */}
        <p className="login-footer">
          Don't have an account?

          {/* Clicking Register Here opens Register page */}
          <span onClick={() => navigate("/register")}>
            Register Here
          </span>
        </p>

      </div>

    </div>

  );
}

// Export Login component to use in other files
export default Login;