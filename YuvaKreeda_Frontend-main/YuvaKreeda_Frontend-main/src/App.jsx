import { Route, BrowserRouter as Router, Routes } from 'react-router-dom';
import AboutUs from './pages/AboutUs';
import DashboardAdmin from './pages/DashboardAdmin';
import DashboardCoach from './pages/DashboardCoach';
import DashboardPlayer from './pages/DashboardPlayer';
import Landing from './pages/Landing';
import Login from './pages/Login';
import Register from './pages/Register';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Landing />} />

        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/about" element={<AboutUs />} />
        <Route path="/dashboard/admin" element={<DashboardAdmin />} />
        <Route path="/dashboard/coach" element={<DashboardCoach />} />
        <Route path="/dashboard/player" element={<DashboardPlayer />} />
      </Routes>
    </Router>
  );
}

export default App;
