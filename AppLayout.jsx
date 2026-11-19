import { Outlet, useNavigate } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import { useAuth } from '../context/AuthContext';

function AppLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    navigate('/');
    logout();
  }

  return (
    <div className="app-shell">
      <Navbar variant="app" userName={user.name.split(' ')[0]} onLogout={handleLogout} />
      <Outlet />
      <Footer />
    </div>
  );
}

export default AppLayout;
