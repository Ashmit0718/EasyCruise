import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Landing from './pages/Landing';
import Login from './pages/Login';
import OTP from './pages/OTP';
import Home from './pages/Home';
import DriverSelect from './pages/DriverSelect';
import Tracking from './pages/Tracking';
import RideSummary from './pages/RideSummary';
import MyRides from './pages/MyRides';
import Profile from './pages/Profile';
import FamilyDashboard from './pages/FamilyDashboard';
import AdminDashboard from './pages/AdminDashboard';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/otp" element={<OTP />} />
        <Route path="/home" element={<Home />} />
        <Route path="/driver-select" element={<DriverSelect />} />
        <Route path="/tracking" element={<Tracking />} />
        <Route path="/summary" element={<RideSummary />} />
        <Route path="/rides" element={<MyRides />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/family" element={<FamilyDashboard />} />
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
