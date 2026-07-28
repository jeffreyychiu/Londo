import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom'
import './App.css'
import { AuthProvider } from './contexts/AuthContext'
import { WorkflowProvider } from './contexts/WorkflowContext'
import TestNav from './components/TestNav'

// User Components
import {
  UserLogin,
  UserHomeScreen,
  RideBooking,
  DeliveryRequest,
  BookingConfirmation,
  RideSharing,
} from './components/user'
import ServiceSelection from './components/user/ServiceSelection'
import NewFeature from './components/assist/NewFeature'
import UserProfile from './components/user/UserProfile'

// Driver Components
import {
  DriverLogin,
  DriverDashboard,
  DriverIncomingRequest,
  DriverActiveTrip,
} from './components/driver'

// Admin Components
import {
  AdminLogin,
  AdminUsersManagement,
  AdminDriversManagement,
  AdminBookingsManagement,
} from './components/admin'
import DriverAssistDashboard from './components/assist/DriverAssistDashboard'

function App() {
  return (
    <AuthProvider>
      <WorkflowProvider>
        <Router>
        <Routes>
          {/* Home/Test Navigation */}
          <Route path="/" element={<TestNav />} />
          
          <Route path="/user/profile" element={<UserProfile />} />
          <Route path="/user/new-feature" element={<NewFeature />} />
          <Route path="/user/driver-assist-dashboard" element={<DriverAssistDashboard />} />      
          <Route path="/user/login" element={<UserLogin />} />
          <Route path="/user/services" element={<ServiceSelection />} />
          <Route path="/user/home" element={<UserHomeScreen />} />
          <Route path="/user/ride-booking" element={<RideBooking />} />
          <Route path="/user/ride-sharing" element={<RideSharing />} />
          <Route path="/user/booking-confirmation" element={<BookingConfirmation />} />
          <Route path="/user/delivery" element={<DeliveryRequest />} />
            

          {/* Driver Routes */}
          <Route path="/driver/login" element={<DriverLogin />} />
          <Route path="/driver/dashboard" element={<DriverDashboard />} />
          <Route path="/driver/incoming-request" element={<DriverIncomingRequest />} />
          <Route path="/driver/active-trip" element={<DriverActiveTrip />} />

          {/* Admin Routes */}
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/admin/users" element={<AdminUsersManagement />} />
          <Route path="/admin/drivers" element={<AdminDriversManagement />} />
          <Route path="/admin/bookings" element={<AdminBookingsManagement />} />
        </Routes>
        </Router>
      </WorkflowProvider>
    </AuthProvider>
  )
}

export default App
