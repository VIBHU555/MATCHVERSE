import { useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import WelcomeModal from '../components/WelcomeModal';
import InterestTag from '../components/InterestTag';
import '../styles/LandingPage.css';

function LandingPage() {
  const [showIntro, setShowIntro] = useState(() => !sessionStorage.getItem('matchverse_intro_seen'));

  function closeIntro() {
    sessionStorage.setItem('matchverse_intro_seen', 'yes');
    setShowIntro(false);
  }

  return (
    <div className="landing">
      {showIntro && (
        <WelcomeModal title="Welcome to MatchVerse" buttonLabel="Explore" onClose={closeIntro}>
          <p>Meet people who share your interests. This is a demo project: the profiles you will see are fictional samples.</p>
        </WelcomeModal>
      )}

      <Navbar />

      <section className="hero">
        <div className="hero-text">
          <h1>Start with what you both love</h1>
          <p>
            Tell MatchVerse your interests and it shows you people who share them, and tells you why each person
            appears.
          </p>
          <div className="hero-actions">
            <Link to="/signup" className="btn btn-primary btn-lg">Create your profile</Link>
            <a href="#how" className="btn btn-ghost btn-lg">See how it works</a>
          </div>
        </div>

        <div className="hero-visual" aria-hidden="true">
          <div className="mock-card mock-back">
            <div className="avatar" style={{ '--hue': 280 }}>A</div>
            <div><strong>Ananya, 20</strong><span>Delhi</span></div>
          </div>
          <div className="mock-card mock-front">
            <div className="avatar avatar-lg" style={{ '--hue': 340 }}>A</div>
            <strong>Aarav, 21</strong>
            <span>Chandigarh</span>
            <div className="tag-list">
              <InterestTag label="Music" shared />
              <InterestTag label="Travel" shared />
              <InterestTag label="Photography" />
            </div>
            <p className="overlap"><strong>67% interests in common</strong><span>2 shared of 3</span></p>
          </div>
        </div>
      </section>

      <section className="section" id="features">
        <h2>Built around shared interests</h2>
        <div className="feature-grid">
          <article className="feature">
            <h3>Interest matching</h3>
            <p>Your saved interests are compared with every profile. Shared ones are highlighted on each card.</p>
          </article>
          <article className="feature">
            <h3>Like or pass</h3>
            <p>Choose who to like and who to skip. Your choices are remembered when you come back.</p>
          </article>
          <article className="feature">
            <h3>Your data stays put</h3>
            <p>This demo keeps everything in your own browser. Nothing is sent to a server.</p>
          </article>
        </div>
      </section>

      <section className="section section-tint" id="how">
        <h2>How it works</h2>
        <ol className="steps">
          <li><h3>Sign up</h3><p>Add your age and pick the interests that describe you.</p></li>
          <li><h3>Browse</h3><p>See people ordered by how many interests you share.</p></li>
          <li><h3>Like</h3><p>Like the people you want to remember. Pass on the rest.</p></li>
        </ol>
      </section>

      <section className="section" id="about">
        <div className="about">
          <div>
            <h2>How the percentage is worked out</h2>
            <p>
              For each profile we count the interests you both have, then divide by the number of
              different interests the two of you list in total. It is a simple rule you can check by
              hand, not a scientific compatibility score.
            </p>
            <p className="about-note">
              MatchVerse is a student project. The people shown are made-up samples, and there is no
              messaging or live users.
            </p>
          </div>
          <div className="formula">
            <p>You: Music, Travel</p>
            <p>Profile: Travel, Movies, Music</p>
            <p>Shared: Music, Travel = 2</p>
            <p>All different interests: 3</p>
            <p className="formula-result">2 / 3 = 67% in common</p>
          </div>
        </div>
      </section>

      <section className="cta">
        <h2>Ready to see who shares your interests?</h2>
        <Link to="/signup" className="btn btn-light btn-lg">Create your profile</Link>
      </section>

      <Footer />
    </div>
  );
}

export default LandingPage;
