import { Link, NavLink } from 'react-router-dom';
import Logo from './Logo';

function Navbar({ variant = 'public', userName, onLogout }) {
  return (
    <header className="navbar">
      <div className="navbar-inner">
        <Logo to={variant === 'app' ? '/home' : '/'} />

        {variant === 'public' ? (
          <>
            <nav className="nav-links" aria-label="Main">
              <a href="#features">Features</a>
              <a href="#how">How it works</a>
              <a href="#about">About</a>
            </nav>
            <div className="nav-actions">
              <Link to="/login" className="btn btn-ghost">Log in</Link>
              <Link to="/signup" className="btn btn-primary">Sign up</Link>
            </div>
          </>
        ) : (
          <>
            <nav className="nav-links" aria-label="Main">
              <NavLink to="/home">Discover</NavLink>
              <NavLink to="/profile">Profile</NavLink>
              <NavLink to="/about">About</NavLink>
            </nav>
            <div className="nav-actions">
              <span className="nav-user">Hi, {userName}</span>
              <button className="btn btn-ghost" onClick={onLogout}>Log out</button>
            </div>
          </>
        )}
      </div>
    </header>
  );
}

export default Navbar;
