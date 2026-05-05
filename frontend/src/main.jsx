import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Login from './login/logIn'
import App from './App.jsx'
import LandingPage from './pages/LandingPage.jsx'
import LeadsDashboard from './pages/LeadsDashboard.jsx'

const router = createBrowserRouter([
  {
    path: '/',
    element: <App/>,
    children: [
      {
        path: '/',
        element: <LandingPage/>
      },
      {
        path: '/login',
        element: <Login/>
      },
      {
        path: '/admin/leads',
        element: <LeadsDashboard/>
      }
    ]
  }
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
)
