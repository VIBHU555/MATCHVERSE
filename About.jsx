import '../styles/Home.css';

function About() {
  return (
    <main className="dashboard profile-page">
      <h1>About MatchVerse</h1>
      <p className="profile-intro">
        MatchVerse is a front-end engineering project that shows how interest-based matching can work in React.
      </p>

      <section className="about-block">
        <h2>How matching works</h2>
        <p>
          We list the interests you share with a profile and divide by all the different interests the two of
          you have. Two shared out of three different interests gives 67%. It is a simple rule, not a real
          compatibility test.
        </p>
      </section>

      <section className="about-block">
        <h2>How your data is handled</h2>
        <p>
          There is no server. Your account, likes and passes are saved in this browser's localStorage, and your
          password is stored as a salted hash. This is fine for a demo but is not production-grade security.
        </p>
      </section>

      <section className="about-block">
        <h2>Sample profiles</h2>
        <p>Every person on the Discover page is fictional. There is no messaging and there are no live users.</p>
      </section>
    </main>
  );
}

export default About;
