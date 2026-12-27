import { PeerUpdate, PaymentEvent, JobQueue } from "./components/Diagrams";
import { useState } from "react";
import { PERSONAL_INFO as me, CODING_PROFILES, SOCIAL_LINKS, PROJECTS, SKILL_CATEGORIES } from "./data/portfolioData";

const flows = {
  Upload: "The server sends the file to Telegram and saves its file ID and folder in MongoDB.",
  Search: "The server searches the MongoDB index. The files stay in Telegram.",
  Download: "The server looks up the file ID in MongoDB and requests a download URL from Telegram.",
};

function FileFlow() {
  const [mode, setMode] = useState("Upload");
  return <figure>
    <div className="modes">{Object.keys(flows).map(key =>
      <button key={key} aria-pressed={mode === key} onClick={() => setMode(key)}>{key}</button>
    )}</div>
    <svg viewBox="0 0 420 130" aria-hidden="true">
      <path d="M90 65H165M255 65H282V101H316"/>
      <g opacity={mode === "Search" ? .25 : 1}>
        <path d="M282 65V29H316"/>
        <rect x="316" y="9" width="102" height="40"/>
        <text x="367" y="34">Telegram</text>
      </g>
      <rect x="2" y="45" width="88" height="40"/>
      <rect x="165" y="45" width="90" height="40"/>
      <rect x="316" y="81" width="102" height="40"/>
      <text x="46" y="70">Explorer</text><text x="210" y="70">Node.js</text>
      <text x="367" y="106">MongoDB</text>
      <circle r="6" cx="127" cy="65"/>
      <circle r="6" cx="282" cy="101"/>
      {mode !== "Search" && <circle r="6" cx="282" cy="29"/>}
    </svg>
    <figcaption aria-live="polite">{flows[mode]}</figcaption>
  </figure>
}

const diagrams = {
  desudn: <PeerUpdate/>,
  "payment-system": <PaymentEvent/>,
  "clockfire-v2": <JobQueue/>,
};

function Work() {
  const [featured, ai] = PROJECTS;
  return <section id="projects">
    <h2>Selected projects</h2>
    <article>
      <div>
        <small>Backend</small>
        <h3>{featured.title}</h3>
        <p>{featured.description}</p>
        <div className="links"><a className="external" href={featured.demo}>Watch demo</a><a className="external" href={featured.githubUrl}>Source code</a></div>
      </div>
      <FileFlow/>
    </article>
    <article>
      <div>
        <small>AI search</small>
        <h3>{ai.title}</h3>
        <p>{ai.description}</p>
        <div className="links"><a className="external" href={ai.githubUrl+"#demo"}>Watch demo</a><a className="external" href={ai.githubUrl}>Source code</a></div>
      </div>
      <figure>
        <small>“Show me an orange tee”</small>
        <svg viewBox="0 0 420 140" aria-hidden="true">
          <text x="103" y="56">Text embedding</text>
          {[5,13,7,17,8,12,4,14,9,6,15,7,10,4,14,8].map((h,i) =>
            <rect key={i} x={42+i*8} y={90-h} width="4" height={h*2} style={{fill:i%3 ? "var(--ink)":"var(--accent)",stroke:"none"}}/>)}
          <path d="M187 72H248m-9-9 9 9-9 9"/>
          <g transform="rotate(9 330 70)">
            <path className="accent" d="M310 20Q330 43 350 20L392 42 375 70 361 62V122H299V62L285 70 268 42Z"/>
            <path d="M304 24Q330 56 356 24M299 114H361M338 56h15v13l-8 4-7-4Z"/>
          </g>
        </svg>
        <figcaption>The model represents words and images as vectors. A close match can surface a shirt even when its title doesn’t say “orange.”</figcaption>
      </figure>
    </article>
    {PROJECTS.map(p => !p.isFeatured &&
      <article key={p.id}>
        <div>
          <small>{p.subtitle}</small>
          <h3>{p.title}</h3>
          <p>{p.description}</p>
          <p className="stack">{p.tags.join(" · ")}</p>
          <div className="links"><a className="external" href={p.githubUrl}>Source code</a></div>
        </div>
        {diagrams[p.id]}
      </article>
    )}
  </section>
}

export default function App() {
  const [copy, setCopy] = useState("Copy email");
  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(me.email);
      setCopy("Copied!");
    } catch {
      setCopy("Select the address to copy");
    }
    setTimeout(() => setCopy("Copy email"), 2500);
  }
  return <>
    <header id="home">
      <a className="mark" href="#home" aria-label="Rounit Kashyap home">rk<span>.</span></a>
      <nav><a href="#projects">Projects</a><a href="#about">About</a><a href="#contact">Contact</a></nav>
      <a href={me.resumeUrl} className="external">Résumé</a>
    </header>
    <main>
      <div className="intro">
        <div>
          <h1>{me.name}</h1>
          <p>I’m a software engineer in India working on backend systems and AI. Lately I’ve been figuring out how to ship smaller software updates and how to find a shirt from a few words.</p>
          <div className="links"><a href={SOCIAL_LINKS[0].url} className="external">GitHub</a><a href={SOCIAL_LINKS[1].url} className="external">LinkedIn</a><a href={"mailto:"+me.email}>Email me</a></div>
        </div>
        <img src="/dragon.png" width="1536" height="1024" alt="A little dragon spots a ladybug on its laptop" title={me.dragonJoke}/>
        <a className="scroll-link" href="#projects">View projects</a>
      </div>
      <Work/>
      <section id="about">
        <div>
          <h2>About me</h2>
          <p>I build systems for fun. Sometimes that starts with a question like “Could I turn Telegram into a file system?” My favorite part is working out the messy details, like what should happen if a download stops halfway through.</p>
        </div>
        <div id="profiles">
          <h2>Coding profiles</h2>
          {CODING_PROFILES.map(({ platform, icon, handle, url }) =>
            <a key={platform} href={url}>
              <img src={icon} width="26" height="26" alt=""/>
              {platform}
              <span className="external">{handle}</span>
            </a>
          )}
        </div>
      </section>
      <section id="skills">
        <h2>Tools & technologies</h2>
        {SKILL_CATEGORIES.map(group => <div className="skills" key={group.title}><strong>{group.title}</strong>{group.skills.map(s => s.name).join(" · ")}</div>)}
      </section>
      <section id="highlights">
        <h2>Achievements & certifications</h2>
        <div className="skills"><strong>Amazon ML Challenge 2026</strong>Top 3,000 among 90,000+ participants</div>
        <div className="skills"><strong>TVS E.P.I.C IT Challenge</strong>Top 500 among 60,000+ participants</div>
        <div className="skills"><strong>Oracle</strong><a className="external" href="https://catalog-education.oracle.com/ords/certview/sharebadge?id=FF37DE8241BBF935F9D8FEABDBE7C410FEF0FC6FDA4667710BA758F31AF80D39">Agentic AI Certified Foundations Associate</a></div>
        <div className="skills"><strong>HackerRank</strong><a className="external" href="https://www.hackerrank.com/certificates/baf37d130891">SQL Certificate</a></div>
        <h3>Campus leadership</h3>
        <div className="skills"><strong>Inspire Club</strong>Tech Lead · 2025–2026</div>
        <div className="skills"><strong>Aarzoo</strong>Craft Wing Coordinator · 2024–2025</div>
      </section>
    </main>
    <footer id="contact">
      <h2>Contact</h2>
      <div className="links"><a className="external" href={"mailto:"+me.email}>{me.email}</a><button onClick={copyEmail} aria-live="polite">{copy}</button><a href="#home">Back to top</a></div>
    </footer>
  </>
}
