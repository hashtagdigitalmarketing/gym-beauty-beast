const programs = [
  { number: "01", name: "Strength & Conditioning", detail: "Build strength. Move with purpose." },
  { number: "02", name: "Personal Training", detail: "Coaching built around your goals." },
  { number: "03", name: "Functional Fitness", detail: "Train for the demands of real life." }
];

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#" aria-label="Beauty and Beast home">
          <span className="brand-mark">B<span>&</span>B</span>
          <span className="brand-name">BEAUTY <b>&</b> BEAST</span>
        </a>
        <nav className="main-nav" aria-label="Main navigation">
          <a href="#programs">Programs</a>
          <a href="#about">Our approach</a>
          <a href="#contact">Contact</a>
        </nav>
        <a className="header-cta" href="#contact">Start your journey <span>↗</span></a>
      </header>

      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow"><span className="live-dot" /> YOUR WORK. YOUR STRENGTH. YOUR STORY.</p>
          <h1>BUILT BY<br /><span>DISCIPLINE.</span></h1>
          <p className="hero-description">
            No shortcuts. No noise. Just focused training, expert guidance and a space
            that pushes you to become your strongest self.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#contact">GET STARTED <span>↗</span></a>
            <a className="text-link" href="#programs">EXPLORE PROGRAMS <span>↓</span></a>
          </div>
          <div className="hero-note"><span className="note-line" /> TRAIN WITH INTENT. LEAVE STRONGER.</div>
        </div>
        <div className="hero-art" role="img" aria-label="Abstract athletic training graphic">
          <div className="art-ring ring-one" />
          <div className="art-ring ring-two" />
          <div className="art-cross">×</div>
          <div className="art-word">BEAST</div>
          <div className="art-index">EST. YOUR NEXT REP<br />DAY ONE / EVERY DAY</div>
          <div className="art-vertical">STRENGTH IS EARNED</div>
        </div>
        <div className="hero-bottom"><span>01 / 04</span><span>SCROLL TO EXPLORE ↓</span><span>FITNESS • FOCUS • CONSISTENCY</span></div>
      </section>

      <div className="ticker" aria-label="Training values">
        <div>SHOW UP <span>✳</span> PUT IN THE WORK <span>✳</span> GET STRONGER <span>✳</span> REPEAT <span>✳</span> SHOW UP <span>✳</span> PUT IN THE WORK <span>✳</span></div>
      </div>

      <section className="intro section-wrap" id="about">
        <div className="section-kicker">THE BEAUTY & BEAST MINDSET / 001</div>
        <div>
          <h2>STRONGER IS<br /><em>A WAY OF LIFE.</em></h2>
          <p className="intro-copy">A better version of you is built one session at a time. We bring the coaching, the community and the energy. You bring the commitment.</p>
        </div>
      </section>

      <section className="programs section-wrap" id="programs">
        <div className="section-heading">
          <div><div className="section-kicker">FIND YOUR FOCUS / 002</div><h2>TRAIN YOUR WAY.</h2></div>
          <p>Different goals. One standard: give every rep a purpose.</p>
        </div>
        <div className="program-list">
          {programs.map((program) => (
            <article className="program-row" key={program.number}>
              <span className="program-number">{program.number}</span>
              <h3>{program.name}</h3>
              <p>{program.detail}</p>
              <span className="program-arrow">↗</span>
            </article>
          ))}
        </div>
      </section>

      <section className="join" id="contact">
        <div className="section-kicker">YOUR NEXT CHAPTER STARTS HERE / 003</div>
        <h2>READY TO<br /><span>PUT IN WORK?</span></h2>
        <p>Talk to our team about memberships, coaching and your first session.</p>
        <a className="button button-dark" href="mailto:hello@gym-beauty-beast.com">LET&apos;S TALK <span>↗</span></a>
      </section>

      <footer className="site-footer">
        <a className="brand" href="#"><span className="brand-mark">B<span>&</span>B</span><span className="brand-name">BEAUTY <b>&</b> BEAST</span></a>
        <span>BUILT BY DISCIPLINE. © {new Date().getFullYear()}</span>
        <a href="#top">BACK TO TOP ↑</a>
      </footer>
    </main>
  );
}
