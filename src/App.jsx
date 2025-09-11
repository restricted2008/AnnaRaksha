import React from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { CSSTransition, TransitionGroup } from 'react-transition-group'
import { useTranslation } from 'react-i18next'

// Page imports
import Login from './pages/Login'
import Register from './pages/Register'
import RoleSelection from './pages/RoleSelection'
import LanguageSelection from './pages/LanguageSelection'

// Farmer pages
import FarmerHome from './pages/farmer/Home'
import FarmerProducts from './pages/farmer/Products'
import RegisterBatch from './pages/farmer/RegisterBatch'
import FarmerDashboard from './pages/farmer/Dashboard'

// Distributor pages
import DistributorHome from './pages/distributor/Home'

// Consumer pages
import ConsumerScan from './pages/consumer/Scan'

// Admin pages
import AdminDashboard from './pages/admin/Dashboard'

// Utility function to check authentication
const isAuthenticated = () => {
  return localStorage.getItem('annaraksha-auth') === 'true'
}

// Utility function to get user role
const getUserRole = () => {
  return localStorage.getItem('annaraksha-role') || null
}

// Protected Route component
const ProtectedRoute = ({ children, role = null }) => {
  if (!isAuthenticated()) {
    return <Navigate to="/login" replace />
  }
  
  if (role && getUserRole() !== role) {
    return <Navigate to="/role" replace />
  }
  
  return children
}

// Page wrapper component for animations
const PageWrapper = ({ children, location }) => {
  return (
    <div className="mobile-container">
      <TransitionGroup>
        <CSSTransition
          key={location.pathname}
          classNames="page"
          timeout={300}
        >
          <div className="page-content">
            {children}
          </div>
        </CSSTransition>
      </TransitionGroup>
    </div>
  )
}

function App() {
  const { ready } = useTranslation()
  
  // Show loading while i18n is initializing
  if (!ready) {
    return (
      <div className="mobile-container flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="spinner border-4 border-gray-200 border-t-4 border-t-primary rounded-full w-12 h-12 animate-spin mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading ANNARAKSHA...</p>
        </div>
      </div>
    )
  }

  return (
    <Router>
      <div className="App">
        <Routes>
          {/* Public Routes */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/language" element={<LanguageSelection />} />
          
          {/* Role Selection (requires auth but not role) */}
          <Route 
            path="/role" 
            element={
              <ProtectedRoute>
                <RoleSelection />
              </ProtectedRoute>
            } 
          />
          
          {/* Farmer Routes */}
          <Route 
            path="/farmer/home" 
            element={
              <ProtectedRoute role="farmer">
                <FarmerHome />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/farmer/products" 
            element={
              <ProtectedRoute role="farmer">
                <FarmerProducts />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/farmer/register-batch" 
            element={
              <ProtectedRoute role="farmer">
                <RegisterBatch />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/farmer/dashboard" 
            element={
              <ProtectedRoute role="farmer">
                <FarmerDashboard />
              </ProtectedRoute>
            } 
          />
          
          {/* Distributor Routes */}
          <Route 
            path="/distributor/home" 
            element={
              <ProtectedRoute role="distributor">
                <DistributorHome />
              </ProtectedRoute>
            } 
          />
          
          {/* Consumer Routes */}
          <Route 
            path="/consumer/scan" 
            element={
              <ProtectedRoute role="consumer">
                <ConsumerScan />
              </ProtectedRoute>
            } 
          />
          
          {/* Admin Routes */}
          <Route 
            path="/admin/dashboard" 
            element={
              <ProtectedRoute role="admin">
                <AdminDashboard />
              </ProtectedRoute>
            } 
          />
          
          {/* Default redirects */}
          <Route path="/" element={
            isAuthenticated() ? (
              getUserRole() ? (
                <Navigate to={`/${getUserRole()}/home`} replace />
              ) : (
                <Navigate to="/role" replace />
              )
            ) : (
              <Navigate to="/login" replace />
            )
          } />
          
          {/* Catch all - redirect to home */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
      
      {/* Page transition styles */}
      <style jsx global>{`
        .page-enter {
          opacity: 0;
          transform: translateX(20px);
        }
        .page-enter-active {
          opacity: 1;
          transform: translateX(0);
          transition: opacity 300ms, transform 300ms;
        }
        .page-exit {
          opacity: 1;
          transform: translateX(0);
        }
        .page-exit-active {
          opacity: 0;
          transform: translateX(-20px);
          transition: opacity 300ms, transform 300ms;
        }
        .page-content {
          position: relative;
          width: 100%;
        }
      `}</style>
    </Router>
  )
}

export default App
