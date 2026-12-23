
import React from "react";

// Import useForm to handle form data and validation
import { useForm } from "react-hook-form";

// Import useNavigate to move from one page to another
import { useNavigate } from "react-router-dom";

// Import CSS file for styling
import "./Register.css";

function Register() {

  // useForm provides methods to manage form
  const { register, handleSubmit, reset } = useForm();

  // useNavigate is used to navigate between pages
  let navigate = useNavigate();

  // Function to execute registration logic
  // userdata contains the details entered by the user
  let registerLogics = (userdata) => {

    // Get existing users from local storage
    // If no users are available, create an empty array
    let users = JSON.parse(localStorage.getItem("users")) || [];

    // Add new user details to the users array
    users.push(userdata);

    // Save updated users array in local storage
    // JSON.stringify converts array into a string
    localStorage.setItem("users", JSON.stringify(users));

    // Display registration success message
    alert("Registration successful!");

    // Clear all form input fields
    reset();

    // Navigate to Login page after registration
    navigate("/login");
  };

  return (
    <>
      {/* Form starts here */}

      {/* handleSubmit validates and submits form data */}
      <form onSubmit={handleSubmit(registerLogics)}>

        {/* Input field for username */}
        {/* register connects input with React Hook Form */}
        <input
          type="text"
          placeholder="Enter User name"
          {...register("name", { required: true })}
        />
        <br />

        {/* Input field for password */}
        <input
          type="password"
          placeholder="Enter Password"
          {...register("password", { required: true })}
        />
        <br />

        {/* Input field for email address */}
        <input
          type="email"
          placeholder="Enter Email Address"
          {...register("email", { required: true })}
        />
        <br />

        {/* Input field for phone number */}
        <input
          type="number"
          placeholder="Phone Number"
          {...register("phone", { required: true })}
        />
        <br />

        {/* Button to submit registration form */}
        <button type="submit">Register</button>

      </form>
    </>
  );
}

// Export Register component to use in other files
export default Register;