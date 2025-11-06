import React from 'react';
import {
  BrowserRouter as Router,
  Route,
  Routes,
  Link,
  useLocation
} from 'react-router-dom';
import { Toaster } from '@/components/ui/toaster';
import { Button } from '@/components/ui/button';
import HomePage from '@/pages/HomePage';
import AboutPage from '@/pages/AboutPage';
import LoginPage from '@/pages/LoginPage';
import RegisterPage from '@/pages/RegisterPage';
import DonorDashboard from '@/pages/DonorDashboard';
import VolunteerDashboard from '@/pages/VolunteerDashboard';
import {
  Home,
  Info,
  UserCircle2,
  FolderHeart as HandHeart,
  Utensils
} from 'lucide-react';
import { motion } from 'framer-motion';

const navItems = [
  { path: '/', label: 'Home', icon: Home },
  { path: '/about', label: 'About', icon: Info },
  { path: '/login', label: 'Login', icon: UserCircle2 },
  { path: '/register', label: 'Register', icon: UserCircle2 }
];

function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 dark:from-slate-900 dark:via-gray-900 dark:to-gray-800">
        <Header />
        <main className="flex-grow container mx-auto px-4 py-8">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/donor-dashboard" element={<DonorDashboard />} />
            <Route path="/volunteer-dashboard" element={<VolunteerDashboard />} />
          </Routes>
        </main>
        <Footer />
        <Toaster />
      </div>
    </Router>
  );
}

const Header = () => {
  const location = useLocation();
  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ type: 'spring', stiffness: 70, damping: 10 }}
      className="bg-white/80 dark:bg-gray-950/80 backdrop-blur-lg shadow-xl sticky top-0 z-50 border-b border-gray-200 dark:border-gray-700/50"
    >
      <nav className="container mx-auto px-4 py-4 flex justify-between items-center">
        <Link to="/" className="text-3xl font-bold flex items-center group">
          <Utensils className="w-10 h-10 mr-2 text-green-600 dark:text-green-400 group-hover:animate-pulse" />
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-green-500 via-teal-500 to-emerald-600 dark:from-green-400 dark:via-teal-400 dark:to-emerald-500">
            SaveMeal
          </span>
        </Link>
        <ul className="flex space-x-1 sm:space-x-2">
          {navItems.map((item) => (
            <li key={item.path}>
              <Button
                variant={location.pathname === item.path ? 'default' : 'ghost'}
                asChild
                className={`text-sm sm:text-base px-3 py-2 sm:px-4 rounded-lg transition-all duration-300 ease-in-out transform hover:scale-105
                  ${location.pathname === item.path
                    ? 'bg-gradient-to-r from-green-500 to-teal-600 text-white shadow-md'
                    : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800'
                  }`}
              >
                <Link to={item.path} className="flex items-center space-x-1 sm:space-x-2">
                  <item.icon
                    className={`w-4 h-4 sm:w-5 sm:h-5 ${location.pathname === item.path ? 'text-white' : 'text-green-600 dark:text-green-400'}`}
                  />
                  <span>{item.label}</span>
                </Link>
              </Button>
            </li>
          ))}
        </ul>
      </nav>
    </motion.header>
  );
};

const Footer = () => (
  <motion.footer
    initial={{ y: 100, opacity: 0 }}
    animate={{ y: 0, opacity: 1 }}
    transition={{ type: 'spring', stiffness: 70, damping: 10, delay: 0.2 }}
    className="bg-gray-200 dark:bg-gray-900 text-center py-8 text-gray-700 dark:text-gray-400 shadow-inner-top mt-auto"
  >
    <p>&copy; {new Date().getFullYear()} SaveMeal. All rights reserved.</p>
    <p className="text-sm mt-1">
      Spreading kindness, one meal at a time. <HandHeart className="inline-block w-4 h-4 text-pink-500" />
    </p>
  </motion.footer>
);

export default App;
