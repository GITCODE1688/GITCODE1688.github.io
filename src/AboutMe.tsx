import './about-me.css';

const skills = ['VB.NET', 'C#', 'Python', 'YOLO', 'Bass', 'Saxophone'];
const hobbies = ['Music', 'Bass', 'Saxophone', 'Swim', 'Cycling', 'Table tennis'];

function AboutMe() {
  return (
    <div className="about-page">
      <div className="about-shell">
        <header className="site-header">
          <a className="home-link" href="/">MONK SU <span>／</span> HOME</a>
          <span className="header-note">PERSONAL PROFILE</span>
        </header>

        <main>
          <section className="intro" aria-labelledby="page-title">
            <div className="intro-copy">
              <p className="eyebrow">A LITTLE INTRODUCTION</p>
              <h1 id="page-title">About Me</h1>
              <p className="intro-subtitle">一些關於我的事．something about me</p>
            </div>
            <div className="identity-art" aria-hidden="true">
              <span className="art-index">01 / PROFILE</span>
              <span className="art-monogram">MS</span>
              <span className="art-name">MONK SU</span>
              <span className="art-stripes" />
            </div>
          </section>

          <section className="facts-section" aria-labelledby="facts-title">
            <div className="section-heading">
              <span className="section-number">01</span>
              <h2 id="facts-title">The basics</h2>
            </div>
            <dl className="facts-grid">
              <div className="fact-item">
                <dt>Name</dt>
                <dd>Monk Su</dd>
              </div>
              <div className="fact-item">
                <dt>Birth</dt>
                <dd>October 1980</dd>
              </div>
              <div className="fact-item">
                <dt>Birthplace</dt>
                <dd>Changhua, Taiwan</dd>
              </div>
              <div className="fact-item fact-wide">
                <dt>Activity areas</dt>
                <dd>Taipei, Hsinchu, Toufen, Taichung, Changhua</dd>
              </div>
            </dl>
          </section>

          <div className="lists-grid">
            <section className="list-section" aria-labelledby="skills-title">
              <div className="section-heading">
                <span className="section-number">02</span>
                <h2 id="skills-title">Skill</h2>
              </div>
              <ol className="item-list">
                {skills.map((skill) => <li key={skill}>{skill}</li>)}
              </ol>
            </section>

            <section className="list-section hobbies-section" aria-labelledby="hobbies-title">
              <div className="section-heading">
                <span className="section-number">03</span>
                <h2 id="hobbies-title">Hobbies</h2>
              </div>
              <ol className="item-list">
                {hobbies.map((hobby) => <li key={hobby}>{hobby}</li>)}
              </ol>
            </section>
          </div>
        </main>

        <footer className="site-footer">
          <a className="home-link" href="/">← Back to home</a>
          <span>ABOUT ME</span>
        </footer>
      </div>
    </div>
  );
}

export default AboutMe;