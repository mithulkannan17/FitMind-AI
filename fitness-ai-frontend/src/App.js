import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';

// Import Components
import Navbar from './components/Navbar';
import Dashboard from './components/Dashboard';
import Nutrition from './components/Nutrition';
import Performance from './components/Performance';
import Profile from './components/Profile';
import FitnessPlan from './components/FitnessPlan';
import ActivityLog from './components/ActivityLog';
import InjuryCheck from './components/InjuryCheck';
import Footer from './components/Footer';
import Login from './components/auth/Login';
import Signup from './components/auth/Signup';
import ProtectedRoute from './components/ProtectedRoute';
import FoodRecommendations from './components/FoodRecommendations';
import TrainingPage from './components/TrainingPage';


const AppLayout = () => {
  const location = useLocation();
  const noLayoutRoutes = ['/login', '/signup'];

  return (
    <div className="flex flex-col min-h-screen bg-gray-100">
      {!noLayoutRoutes.includes(location.pathname) && <Navbar />}
      <main className="flex-grow">
        <Routes>
          {/* Public Routes */}
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />

          {/* Protected Routes */}
          <Route element={<ProtectedRoute />}>
            <Route path="/" element={<Dashboard />} />
            <Route path="/nutrition" element={<Nutrition />} />
            <Route path="/performance" element={<Performance />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/fitness-plan" element={<FitnessPlan />} />
            <Route path="/activity-log" element={<ActivityLog />} />
            <Route path="/injury-check" element={<InjuryCheck />} />
            <Route path="/food-recommendations" element={<FoodRecommendations />} />
            <Route path="/training" element={<TrainingPage />} />
          </Route>
        </Routes>
      </main>
      {!noLayoutRoutes.includes(location.pathname) && <Footer />}
    </div>
  );
};

function App() {
  return (
    <AuthProvider>
      <Router>
        <AppLayout />
      </Router>
    </AuthProvider>
  );
}

export default App;