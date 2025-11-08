import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider, useAuth } from './contexts/AuthContext'
import Login from './pages/auth/Login'
import Signup from './pages/auth/Signup'
import Dashboard from './pages/Dashboard'
import SchemesList from './pages/schemes/SchemesList'
import SchemeDetail from './pages/schemes/SchemeDetail'
import PlotsInventory from './pages/plots/PlotsInventory'
import Profile from './pages/profile/Profile'
import LeadsList from './pages/leads/LeadsList'
import AddLead from './pages/leads/AddLead'
import Holdings from './pages/holdings/Holdings'
import CollateralHub from './pages/collateral/CollateralHub'
import Commission from './pages/commission/Commission'
import Layout from './components/Layout'

const PrivateRoute = ({ children }: { children: React.ReactNode }) => {
  const { isAuthenticated } = useAuth()
  return isAuthenticated ? <>{children}</> : <Navigate to="/login" />
}

function AppRoutes() {
  const { isAuthenticated, loading } = useAuth()

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>
  }

  return (
    <Routes>
      <Route path="/login" element={isAuthenticated ? <Navigate to="/" replace /> : <Login />} />
      <Route path="/signup" element={isAuthenticated ? <Navigate to="/" replace /> : <Signup />} />
      <Route
        path="/"
        element={
          <PrivateRoute>
            <Layout />
          </PrivateRoute>
        }
      >
        <Route index element={<Dashboard />} />
        <Route path="schemes" element={<SchemesList />} />
        <Route path="schemes/:id" element={<SchemeDetail />} />
        <Route path="plots" element={<PlotsInventory />} />
        <Route path="profile" element={<Profile />} />
        <Route path="leads" element={<LeadsList />} />
        <Route path="leads/add" element={<AddLead />} />
        <Route path="holdings" element={<Holdings />} />
        <Route path="collateral" element={<CollateralHub />} />
        <Route path="commission" element={<Commission />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

function App() {
  return (
    <AuthProvider>
      <Router>
        <AppRoutes />
      </Router>
    </AuthProvider>
  )
}

export default App

