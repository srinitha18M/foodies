
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
// Import CSS file to style the Register page
import "./Register.css";

function Register() {

  // Used to navigate from Register page to Login page
  const navigate = useNavigate();

  // useForm is used to manage form data and validation
  const {
    register, // Connects input fields with React Hook Form
    handleSubmit, // Handles form submission
    reset, // Clears all input fields after submission
    formState: { errors } // Stores validation error messages
  } = useForm({
    mode: "onBlur" // Shows validation errors when we leave the input field
  });

  // Function that runs when the registration form is submitted successfully
  let registerLogics = (userdata) => {

    // Get the existing users from localStorage
    // If no users are available, create an empty array
    let users = JSON.parse(localStorage.getItem("users")) || [];

    // Add the new user details to the users array
    users.push(userdata);

    // Convert the users array into a string and save it in localStorage
    localStorage.setItem("users", JSON.stringify(users));

    // Display a success message after registration
    alert("Registration successful!");

    // Clear all input fields after successful registration
    reset();

    // Redirect the user to the Login page
    navigate("/Login");
  };

  return (
    <div className="register-container">

      {/* Form submission is handled by handleSubmit */}
      <form onSubmit={handleSubmit(registerLogics)}>

        {/* Registration form heading */}
        <h2>Registration Form</h2>

        {/* User Name */}
        <input
          type="text" // Text format is used for user name input
          placeholder="Enter User name"
          {...register("name", {
            // User name is mandatory
            required: "User name is required",

            // User name must contain at least 3 characters
            minLength: {
              value: 3,
              message: "Name must contain at least 3 characters"
            },

            // User name cannot contain more than 20 characters
            maxLength: {
              value: 20,
              message: "Name cannot exceed 20 characters"
            },

            // Allows only alphabets and spaces
            pattern: {
              value: /^[A-Za-z ]+$/,
              message: "Only alphabets are allowed"
            }
          })}
        />

        {/* Display user name validation error */}
        {errors.name && (
          <p className="error">{errors.name.message}</p>
        )}

        {/* Password */}
        <input
          type="password" // Hides the entered password characters
          placeholder="Enter Password"
          {...register("password", {
            // Password is mandatory
            required: "Password is required",

            // Password must contain at least 6 characters
            minLength: {
              value: 6,
              message: "Password must contain at least 6 characters"
            },

            // Password must contain at least one letter and one number
            pattern: {
              value: /^(?=.*[A-Za-z])(?=.*\d).+$/,
              message: "Password must contain letters and numbers"
            }
          })}
        />

        {/* Display password validation error */}
        {errors.password && (
          <p className="error">{errors.password.message}</p>
        )}

        {/* Email */}
        <input
          type="email" // Validates the entered email format
          placeholder="Enter Email Address"
          {...register("email", {
            // Email is mandatory
            required: "Email is required",

            // Checks whether the entered email has a valid format
            pattern: {
              value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
              message: "Enter a valid email address"
            }
          })}
        />

        {/* Display email validation error */}
        {errors.email && (
          <p className="error">{errors.email.message}</p>
        )}

        {/* Phone */}
        <input
          type="tel" // Used for entering a phone number
          placeholder="Phone Number"
          {...register("phone", {
            // Phone number is mandatory
            required: "Phone number is required",

            // Allows exactly 10 digits
            pattern: {
              value: /^[0-9]{10}$/,
              message: "Enter a valid 10-digit phone number"
            }
          })}
        />

        {/* Display phone number validation error */}
        {errors.phone && (
          <p className="error">{errors.phone.message}</p>
        )}

        {/* Button to submit the registration form */}
        <button type="submit">Register</button>

        {/* Button to clear all form fields */}
        <button type="button" onClick={() => reset()}>
          Reset
        </button>
      </form>
    </div>
  );
}

// Export Register component so it can be used in other files
export default Register;