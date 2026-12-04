"use client";

const programs = [
  { no: "01", title: "Strength training", text: "Build a stronger foundation with focused resistance training and progressive routines.", tag: "BUILD STRENGTH", image: "strength" },
  { no: "02", title: "Personal coaching", text: "Get guidance, structure and accountability shaped around your individual goals.", tag: "TRAIN WITH PURPOSE", image: "coaching" },
  { no: "03", title: "Functional fitness", text: "Improve mobility, stamina and the everyday strength that carries beyond the gym.", tag: "MOVE BETTER", image: "functional" }
];

const benefits = [
  ["01", "A space to focus", "A considered training environment where you can tune out distractions and get to work."],
  ["02", "Guidance that matters", "Get support with movement, technique and building a routine you can stay consistent with."],
  ["03", "Progress over perfection", "Small, repeatable efforts add up. Your training should meet you where you are and help you move forward."]
];

const faqs = [
  ["I'm new to the gym. Can I join?", "Absolutely. You can start at your own pace. Get in touch and the team can help you understand the options and find a comfortable starting point."],
  ["Do you offer personal training?", "Personal coaching is one of the training options. Contact the team to discuss availability and the kind of support you're looking for."],
  ["How do I choose a membership?", "Tell the team about your goals and how often you plan to train. They'll help you find the right membership option."],
  ["Can I visit before joining?", "Get in touch to arrange a visit and learn more about the training space."]
];

export default function Home() {
  return (
    <main id="top">
      <header className="site-header">
        <a className="brand" href="#top" aria-label="Beauty and Beast home">
          <span className="brand-mark">B<span>&</span>B</span>
          <span className="brand-name">BEAUTY <b>&</b> BEAST<span className="brand-sub">FITNESS STUDIO</span></span>
        </a>
        <nav className="main-nav" aria-label="Main navigation">
          <a href="#about">Our approach</a><a href="#programs">Training</a><a href="#membership">Membership</a><a href="#faq">FAQs</a>
        </nav>
        <a className="header-cta" href="#contact">BOOK A VISIT <span>↗</span></a>
      </header>

      <section className="hero">
        <div className="hero-content">
          <p className="eyebrow"><span className="eyebrow-line" /> THE WORK IS YOURS. THE SPACE IS OURS.</p>
          <h1>MAKE<br />YOURSELF<br /><em>STRONGER.</em></h1>
          <p className="hero-lede">A focused space to build strength, move with confidence and make training part of your life.</p>
          <div className="hero-actions"><a className="button button-dark" href="#contact">START YOUR JOURNEY <span>↗</span></a><a className="under-link" href="#programs">EXPLORE TRAINING <span>↓</span></a></div>
          <div className="hero-footnote"><span>01 — 04</span><span>STRENGTH / FOCUS / CONSISTENCY</span></div>
        </div>
        <div className="hero-photo">
          <div className="photo-shade" />
          <div className="hero-photo-label"><span>BEAUTY & BEAST</span><span>TRAIN WITH INTENT.</span></div>
          <div className="hero-stamp">B<span>&</span>B</div>
        </div>
        <div className="hero-side-note">BUILT THROUGH CONSISTENCY · EST. YOUR NEXT REP</div>
      </section>

      <div className="marquee"><div>SHOW UP <i>✳</i> PUT IN THE WORK <i>✳</i> GET STRONGER <i>✳</i> REPEAT <i>✳</i> SHOW UP <i>✳</i> PUT IN THE WORK <i>✳</i> GET STRONGER <i>✳</i></div></div>

      <section className="intro section-pad" id="about">
        <div className="section-label">01 / THE MINDSET</div>
        <div className="intro-main">
          <p className="overline">MORE THAN A WORKOUT.</p>
          <h2>YOUR STRONGEST<br /><span>SELF STARTS HERE.</span></h2>
          <div className="intro-bottom"><p>Progress isn't a finish line. It's a practice. We believe in showing up, learning your limits and getting a little stronger every time.</p><a className="circle-link" href="#programs" aria-label="Explore training">↘</a></div>
        </div>
        <div className="intro-image" role="img" aria-label="Athlete training with weights" />
      </section>

      <section className="programs section-pad" id="programs">
        <div className="section-topline"><div><div className="section-label">02 / FIND YOUR FOCUS</div><h2>WAYS TO <em>TRAIN.</em></h2></div><p>Different goals. One standard: make every session count.</p></div>
        <div className="program-grid">
          {programs.map((program) => <article className="program-card" key={program.no}>
            <div className={`program-image ${program.image}`}><span>{program.no}</span><b>↗</b></div>
            <div className="program-meta">{program.tag}</div><h3>{program.title}</h3><p>{program.text}</p>
          </article>)}
        </div>
      </section>

      <section className="manifesto">
        <div className="manifesto-image" role="img" aria-label="Strength training in a gym" />
        <div className="manifesto-copy"><div className="section-label">03 / THE BEAUTY & BEAST STANDARD</div><h2>DISCIPLINE<br />LOOKS GOOD<br /><em>ON YOU.</em></h2><p>There is no single way to get stronger. Your starting point is yours. Your pace is yours. What matters is having the space and support to keep going.</p><a className="button button-outline" href="#contact">COME SEE THE SPACE <span>↗</span></a></div>
      </section>

      <section className="benefits section-pad">
        <div className="section-topline"><div><div className="section-label">04 / WHY TRAIN HERE</div><h2>MADE FOR<br /><em>YOUR PROGRESS.</em></h2></div><p>Good training is more than equipment. It's the environment, the guidance and the habits you build.</p></div>
        <div className="benefit-list">{benefits.map(([no, title, text]) => <article className="benefit-row" key={no}><span>{no}</span><h3>{title}</h3><p>{text}</p><b>↗</b></article>)}</div>
      </section>

      <section className="membership section-pad" id="membership">
        <div className="membership-heading"><div className="section-label">05 / MEMBERSHIP</div><h2>FIND YOUR<br /><em>RHYTHM.</em></h2><p>Your routine should work for your life. Talk with the team about membership and coaching options.</p><a className="button button-dark" href="#contact">ASK ABOUT MEMBERSHIP <span>↗</span></a></div>
        <div className="membership-cards">
          <article><span>01 / INDEPENDENT</span><h3>Gym access</h3><p>For those who are ready to own their routine and put in consistent work.</p><a href="#contact">ENQUIRE ↗</a></article>
          <article className="featured-plan"><span>02 / GUIDED</span><h3>Personal coaching</h3><p>For those who want focused support, guidance and accountability.</p><a href="#contact">ENQUIRE ↗</a></article>
          <article><span>03 / FLEXIBLE</span><h3>Find your fit</h3><p>Talk through your goals and discover the option that makes sense for you.</p><a href="#contact">ENQUIRE ↗</a></article>
        </div>
        <p className="membership-note">Membership availability, inclusions and pricing are confirmed directly by the team.</p>
      </section>

      <section className="faq section-pad" id="faq">
        <div><div className="section-label">06 / GOOD TO KNOW</div><h2>QUESTIONS?<br /><em>WE'RE HERE.</em></h2></div>
        <div className="faq-list">{faqs.map(([question, answer]) => <details key={question}><summary>{question}<span>+</span></summary><p>{answer}</p></details>)}</div>
      </section>

      <section className="contact" id="contact">
        <div className="contact-image" />
        <div className="contact-copy"><div className="section-label">07 / YOUR NEXT CHAPTER</div><h2>READY TO<br /><em>PUT IN WORK?</em></h2><p>Come by, ask a question or talk through your goals. Your next step can be a simple conversation.</p><a className="button button-dark" href="mailto:hello@gym-beauty-beast.com?subject=Beauty%20%26%20Beast%20Gym%20Enquiry">GET IN TOUCH <span>↗</span></a><small>Contact details and location can be added here.</small></div>
      </section>

      <footer className="site-footer">
        <a className="brand footer-brand" href="#top"><span className="brand-mark">B<span>&</span>B</span><span className="brand-name">BEAUTY <b>&</b> BEAST<span className="brand-sub">FITNESS STUDIO</span></span></a>
        <div className="footer-links"><a href="#about">ABOUT</a><a href="#programs">TRAINING</a><a href="#membership">MEMBERSHIP</a><a href="#contact">CONTACT</a></div>
        <span className="copyright">BUILT BY DISCIPLINE. © {new Date().getFullYear()}</span><a className="back-top" href="#top">BACK TO TOP ↑</a>
      </footer>
    </main>
  );
}
