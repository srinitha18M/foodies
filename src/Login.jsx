
import React from "react"; 

// Import useForm to handle form data and validation
import { useForm } from "react-hook-form";

// Import useNavigate to move from one page to another
import { useNavigate } from "react-router-dom";

// Import CSS file to style the Login page
import "./Login.css";

function Login() {

  // useForm provides register, handleSubmit and reset functions
  // register connects input fields with the form
  // handleSubmit handles form submission
  // reset clears all form fields
  let { register, handleSubmit, reset } = useForm();

  // useNavigate is used to navigate to different pages
  let navigate = useNavigate();

  // Function to check the entered login details
  // loginData contains the email and password entered by the user
  let loginLogics = (loginData) => {

    // Get registered user details from localStorage
    // JSON.parse converts stored JSON data into JavaScript data
    // If no users are available, an empty array is used
    const registeredUsers =
      JSON.parse(localStorage.getItem("users")) || [];

    // find() checks whether the entered email and password match
    // any registered user's email and password
    const validUser = registeredUsers.find(
      (user) =>
        user.email === loginData.email &&
        user.password === loginData.password
    );

    // Checks whether the entered login details are correct
    if (validUser) {

      // Store the logged-in user's details in localStorage
      // JSON.stringify converts the user object into a string
      localStorage.setItem(
        "loggedInUser",
        JSON.stringify(validUser)
      );

      // If login is successful, move to the veg page
      navigate("/veg");

    } else {

      // If email or password is incorrect, show an alert message
      alert("Invalid Email or Password!");
    }
  };

  return (
    // Main container for the Login page
    <div className="login-page">

      {/* Login form container */}
      <div className="login-container">

        {/* Displays the restaurant logo */}
        <h1 className="login-logo">FOODIE.</h1>

        {/* Displays the welcome heading */}
        <h2>Welcome Back!</h2>

        {/* Displays a short login message */}
        <p>Login to continue your food journey 🍔</p>

        {/* Form submission calls handleSubmit first */}
        {/* handleSubmit checks the form and then calls loginLogics */}
        <form onSubmit={handleSubmit(loginLogics)}>

          {/* EMAIL INPUT SECTION */}
          <div className="input-group">

            {/* Label for email input */}
            <label>Email Address</label>

            {/* Input field to enter email */}
            <input
              type="email"
              placeholder="Enter your email"

              // register connects this input with React Hook Form
              // required: true makes the email field compulsory
              {...register("email", { required: true })}
            />
          </div>

          {/* PASSWORD INPUT SECTION */}
          <div className="input-group">

            {/* Label for password input */}
            <label>Password</label>

            {/* Input field to enter password */}
            <input
              type="password"
              placeholder="Enter your password"

              // register connects this input with React Hook Form
              // required: true makes the password field compulsory
              {...register("password", { required: true })}
            />
          </div>

          {/* LOGIN BUTTON */}
          {/* type="submit" submits the form */}
          <button type="submit" className="login-btn">
            LOGIN
          </button>

        </form>

        {/* REGISTER SECTION */}
        <p className="login-footer">

          {/* Message for users who do not have an account */}
          Don't have an account?

          {/* Clicking Register Here opens the Register page */}
          <span onClick={() => navigate("/register")}>
            {" "}Register Here
          </span>
        </p>

      </div>
    </div>
  );
}

// Export Login component to use it in other files
export default Login;