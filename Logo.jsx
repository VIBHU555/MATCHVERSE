import { Link } from 'react-router-dom';

function Logo({ to = '/' }) {
  return (
    <Link to={to} className="logo" aria-label="MatchVerse home">
      <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">
        <path fill="currentColor" d="M12 21s-7.5-4.6-9.6-9.2C.9 8.3 3 4.5 6.7 4.5c2 0 3.5 1 5.3 3 1.8-2 3.3-3 5.3-3C21 4.500 23.1 8.3 21.6 11.800 19.500 16.400 12 21 12 21z" />
      </svg>
      MatchVerse
    </Link>
  );
}

export default Logo;
