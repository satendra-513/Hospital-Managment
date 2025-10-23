// src/main.jsx
import React from 'react'
import ReactDOM from 'react-dom/client'
import './index.css'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import App from './App.jsx'
import AppContextProvider from './context/AppContext.jsx'

const router = createBrowserRouter([
  {
    path: '/*',
    element: (
      <AppContextProvider>
        <App />
      </AppContextProvider>
    ),
  },
])

ReactDOM.createRoot(document.getElementById('root')).render(
  <RouterProvider router={router} />
)
