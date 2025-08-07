// ✅ This is for Vite + React setup (most common for beginners)
import React from "react"
import ReactDOM from "react-dom/client"
import { Provider } from "react-redux"
import { store } from "./lib/store"
import App from "./App"
import "./index.css"

// This is the ENTRY POINT - where everything starts
ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    {/* Redux Provider makes store available to all components */}
    <Provider store={store}>
      <App />
    </Provider>
  </React.StrictMode>,
)
