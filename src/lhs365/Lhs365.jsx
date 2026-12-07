import { useEffect, useRef, useState } from "react";
import Celebration from "./Celebration.jsx";
import ReadingAccess from "./ReadingAccess";
import AdminDashboard from "./AdminDashboard";
import { liveReading } from "./reading-client.mjs";
import StepsArchive from "./StepsArchive";
import OpenDayThanks from "./OpenDayThanks";
import "./lhs365.css";
import "./challenge-brand.css";
import "./challenges-page.css";
import CelebrationArt from "./CelebrationArt";
import { formatHeight, PAGE_HEIGHT_MM } from "./tower.mjs";


function currentRoute() {
  return (window.location.hash.slice(1).split("?")[0] || "/");
}

function Home() {
  const aboutDialog = useRef(null);
  const [summary, setSummary] = useState(null);
  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/reading?resource=celebration-summary", { signal: controller.signal, cache: "no-store" })
      .then(response => response.ok ? response.json() : Promise.reject())
      .then(value => { if ([value.pages, value.finished, value.participants].every(n => Number.isSafeInteger(n) && n >= 0)) setSummary(value); })
      .catch(() => {});
    return () => controller.abort();
  }, []);

  return (
    <div className="challenge-home">
      <section className="adventure-intro">
        <span className="adventure-tag">LEICESTER HIGH · LHS 365 · TOGETHER FOR SNEHALAYA</span>
        <h1>Small actions.<br /><span>Big adventures.</span></h1>
        <p>Read, share, explore. A little every day, together.</p>
        <button className="about-365-trigger" type="button" onClick={() => aboutDialog.current?.showModal()}>
          What is LHS 365?
        </button>
        <span className="home-spark spark-left" aria-hidden="true">✳</span>
        <span className="home-spark spark-right" aria-hidden="true">✦</span>
      </section>
      <dialog className="about-365-dialog" ref={aboutDialog} aria-labelledby="about-365-title">
        <form method="dialog">
          <button className="dialog-close" value="close" aria-label="Close">×</button>
          <span className="adventure-tag">BEYOND THE CLASSROOM</span>
          <h2 id="about-365-title">What is LHS 365?</h2>
          <p>Education does not stop at the school gates. LHS 365 helps students notice and embrace opportunities to read, move, create, serve and explore.</p>
          <p>Our challenges are inclusive, purposeful and shared. When each person contributes a little, the whole community can achieve more than any of us could alone.</p>
          <p>Every adventure also keeps our friendship with Snehalaya visible—connecting everyday action at Leicester High with a wider sense of community and possibility.</p>
          <button className="dialog-done" value="close">Got it</button>
        </form>
      </dialog>
      <section className="reading-feature reading-feature--open" aria-labelledby="reading-feature-title">
        <div className="reading-feature-copy">
          <span className="challenge-badge">AUTUMN 2026 · NOW OPEN</span>
          <h2 id="reading-feature-title">Read. Stack.<br /><em>Reach higher.</em></h2>
          <p>Every page adds to our whole-school tower.</p>
          <a className="challenge-cta" href="#/reading">Log a book <span aria-hidden="true">➜</span></a>
          <a className="home-celebrate-link" href="#/celebration">Meet our reading stars <span aria-hidden="true">↗</span></a>
        </div>
        {summary ? <div className="home-tower-scene">
          <span className="home-tower-sticker">LOOK WHAT WE’RE BUILDING</span>
          <strong className="home-tower-height">{formatHeight(summary.pages * PAGE_HEIGHT_MM)} <small>together</small></strong>
          <CelebrationArt pages={summary.pages}/>
          <p>{summary.pages.toLocaleString()} pages · {summary.finished.toLocaleString()} books finished</p>
        </div> : <div className="home-book-art" role="img" aria-label="A playful stack of books celebrates the open reading challenge.">
          <span className="book-art-sticker">LET'S<br />READ</span>
          <span className="art-twinkle">✦</span>
          <span className="tower-now-label">HOW HIGH CAN WE GO?</span>
          <div className="home-live-stack" aria-hidden="true">
            <i>EVERY PAGE COUNTS</i>
            <i>ONE MORE CHAPTER</i>
            <i>READ TOGETHER</i>
          </div>
          <div className="book-art-ground" />
        </div>}
      </section>
      <section className="cookbook-feature" aria-labelledby="cookbook-feature-title">
        <div className="cookbook-feature-copy">
          <span className="cookbook-kicker">NEW COMMUNITY PROJECT · LHS + SNEHALAYA</span>
          <h2 id="cookbook-feature-title">At Our <span>Table</span></h2>
          <p>Family favourites, treasured recipes and something good to share.</p>
          <a className="cookbook-cta" href="https://table.365.25thirty.school">
            Open the cookbook <span aria-hidden="true">➜</span>
          </a>
          <small>Free to explore · Optional donations support Snehalaya’s new kitchen and bakery</small>
        </div>
        <a className="cookbook-feature-image" href="https://table.365.25thirty.school" aria-label="Open At Our Table community cookbook">
          <img src="/at-our-table-family.webp" alt="An illustrative gathering of people preparing and sharing food at a table" />
          <span>Many cultures.<br />One community.</span>
        </a>
      </section>
      <section className="past-adventure" aria-labelledby="past-adventure-title">
        <div className="past-success-copy">
          <span className="adventure-tag">OUR FIRST ADVENTURE · MISSION ACCOMPLISHED</span>
          <h2 id="past-adventure-title">We made it to Snehalaya—and kept going.</h2>
          <a href="#/steps">See the journey <span aria-hidden="true">➜</span></a>
        </div>
        <dl className="past-success-stats" aria-label="Steps to Snehalaya final results">
          <div className="past-success-total"><dt>Together we reached</dt><dd>8,535.1 <small>km</small></dd></div>
          <div><dt>Of our 7,000 km goal</dt><dd>122%</dd></div>
          <div><dt>Beyond the finish line</dt><dd>1,535.1 <small>km</small></dd></div>
          <div><dt>Community effort</dt><dd>125 <small>people · 849 activities</small></dd></div>
        </dl>
      </section>
    </div>
  );
}

export default function Lhs365() {
  const [route, setRoute] = useState(currentRoute);
  const main = useRef(null);
  useEffect(() => {
    const navigate = () => {
      if (!window.location.hash || window.location.hash.startsWith("#/")) {
        setRoute(currentRoute());
        window.scrollTo(0, 0);
        main.current?.focus();
      }
    };
    window.addEventListener("hashchange", navigate);
    return () => window.removeEventListener("hashchange", navigate);
  }, []);
  useEffect(() => {
    document.title = `${route === "/celebration" ? "Reading celebration" : route === "/admin" ? "Reading admin" : route === "/teacher" ? "Teacher reading dashboard" : route === "/open-day" ? "Thank you for Open Day" : route === "/reading" ? "Read for Snehalaya" : route === "/steps" ? "Steps to Snehalaya" : "Learning beyond school"} | 25Thirty 365 · Leicester High School`;
  }, [route]);
  return (
    <div className={`lhs365 ${route === "/reading" || route === "/admin" ? "reading-theme" : "adventure-theme"}`}>
      <a
        className="skip-link"
        href="#main-content"
        onClick={(event) => {
          event.preventDefault();
          main.current?.focus();
          main.current?.scrollIntoView();
        }}
      >
        Skip to content
      </a>
      <header className="site-header">
        <a className="brand" href="#/" aria-label="LHS 365 home">
          <span className="school-logo-tile"><img src="/lhs-logo.png" alt="Leicester High School" /></span>
          <span>LHS <b>365</b><small>PART OF 25THIRTY SCHOOL</small></span>
        </a>
        <nav aria-label="Main navigation">
          <a href="#/" aria-current={route === "/" || route === "/challenges" ? "page" : undefined}>
            Challenges <span className="nav-challenge-count" aria-label="2 challenges">2</span>
          </a>
          <a href="#/reading" aria-current={route === "/reading" ? "page" : undefined}>Book challenge</a>
          <a href="#/celebration" aria-current={route === "/celebration" ? "page" : undefined}>Celebrate</a>
          <a href="#/open-day" aria-current={route === "/open-day" ? "page" : undefined}>Open Day thank-you</a>
          <a href="https://table.365.25thirty.school">At Our Table <span aria-hidden="true">↗</span></a>
        </nav>
        <span className="school-context">A little every day. <span aria-hidden="true">✦</span></span>
      </header>
      <main id="main-content" ref={main} tabIndex={-1}>
        {route === "/celebration" ? <Celebration /> : route === "/steps" ? <StepsArchive /> : route === "/admin" ? <AdminDashboard /> : route === "/teacher" ? <AdminDashboard view="teacher" /> : route === "/open-day" ? <OpenDayThanks /> : route === "/reading" ? <ReadingAccess /> : <Home />}
      </main>
      <footer className="site-footer">
        <p>Leicester High School · LHS 365</p>
        <a href="#/admin">{liveReading ? "Reading admin" : "Admin preview"}</a>
        <a className="suite-link" href="https://25thirty.school">Part of 25Thirty School ↗</a>
      </footer>
    </div>
  );
}
