import Logo from './Logo';

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <Logo />
        <p>A university Front-End Engineering project. All profiles are fictional samples and your data stays in your browser.</p>
        <p className="footer-copy">&copy; 2026 MatchVerse</p>
      </div>
    </footer>
  );
}

export default Footer;
