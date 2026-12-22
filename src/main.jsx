
// Import StrictMode from React to help identify potential problems
import { StrictMode } from 'react'

// Import createRoot to create the root of the React application
import { createRoot } from 'react-dom/client'

// Import the CSS file for global styling
import './index.css'

// Import the main App component
import App from './App.jsx'

// Import Provider to connect Redux store with the React application
import { Provider } from 'react-redux'

// Import the Redux store
import store from './store.js'

// Find the root element in the HTML and render the React application inside it
createRoot(document.getElementById('root')).render(
  // Wrap the application with StrictMode
  <StrictMode>
    {/* Provider makes the Redux store available to all components */}
    <Provider store={store}>
      {/* Display the main App component */}
      <App />
    </Provider>
  </StrictMode>,
);
