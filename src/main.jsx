import { createRoot } from 'react-dom/client'
import '@fontsource/young-serif/latin-400.css'
import '@fontsource-variable/figtree/wght.css'
import './style.css'
import { nextSabbath, time, date } from './sabbath'
import { map, timesConfirmed, services, midweek, questions, beliefs, ministries } from './content'

const Directions = () => <a className="button" href={map} target="_blank" rel="noreferrer">Get directions</a>

const Horizon = () => (
  <svg className="horizon" viewBox="0 0 1440 700" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
    <defs>
      <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#1b2447" /><stop offset=".45" stopColor="#5a3f6e" />
        <stop offset=".75" stopColor="#c8657a" /><stop offset="1" stopColor="#f3b04a" />
      </linearGradient>
      <linearGradient id="sea" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#8a4d70" /><stop offset="1" stopColor="#1b2447" />
      </linearGradient>
    </defs>
    <rect width="1440" height="560" fill="url(#sky)" />
    <circle cx="1060" cy="545" r="92" fill="#ffd98a" />
    <rect y="550" width="1440" height="150" fill="url(#sea)" />
    <g fill="#ffd98a">
      <rect x="975" y="560" width="170" height="5" rx="2" opacity=".9" /><rect x="1000" y="578" width="125" height="5" rx="2" opacity=".7" />
      <rect x="985" y="600" width="150" height="4" rx="2" opacity=".5" /><rect x="1025" y="626" width="75" height="4" rx="2" opacity=".35" />
    </g>
    <path d="M0 520C150 480 260 500 400 522S680 550 860 551L0 580Z" fill="#33294f" />
    <path d="M0 610C240 570 460 640 720 660S1200 650 1440 672V700H0Z" fill="#141b36" />
  </svg>
)

function SabbathPanel() {
  const { start, end, isNow } = nextSabbath()
  return (
    <aside className="sabbath">
      <h2>{isNow ? 'Happy Sabbath' : 'Next Sabbath'}</h2>
      <dl>
        <div><dt>{isNow ? 'Began' : 'Begins'}</dt><dd><b>{time(start)}</b>{date(start)}</dd></div>
        <div><dt>Ends</dt><dd><b>{time(end)}</b>{date(end)}</dd></div>
      </dl>
      <p>Approximate sunset times for Gqeberha</p>
    </aside>
  )
}

const App = () => <>
  <a className="skip" href="#main">Skip to content</a>
  <header><div className="wrap bar">
    <a className="name" href="#top">Kabega Park<span>Seventh-day Adventist Church</span></a>
    <nav aria-label="Main"><a href="#visit">Visit</a><a href="#beliefs">Beliefs</a><a href="#ministries">Ministries</a><a href="#find">Find us</a></nav>
  </div></header>
  <main id="main">
    <section className="hero" id="top"><Horizon />
      <div className="wrap hero-grid">
        <div>
          <h1>Come and rest with us this Sabbath</h1>
          <p>We are a Seventh-day Adventist church family in Kabega Park, Gqeberha. Visitors are always welcome.</p>
          <div className="actions"><Directions /><a className="quiet" href="#visit">Plan your visit</a></div>
        </div>
        <SabbathPanel />
      </div>
    </section>

    <section id="visit"><div className="wrap split">
      <div>
        <h2>Saturday at church</h2>
        <ol className="times">{services.map(([t, n, d]) => <li key={n}><time>{t}</time><div><h3>{n}</h3><p>{d}</p></div></li>)}</ol>
        <p className="mid"><strong>{midweek[1]}</strong> {midweek[0]}</p>
        {!timesConfirmed && <p className="note">Service times are still being confirmed.</p>}
      </div>
      <div>
        <h2>Your first visit</h2>
        {questions.map(([q, a], i) => <details key={q} open={i === 0}><summary>{q}</summary><p>{a}</p></details>)}
      </div>
    </div></section>

    <section id="beliefs" className="tint"><div className="wrap">
      <h2>What we believe</h2>
      <p className="lead">Seventh-day Adventists are Protestant Christians. These four beliefs are at the heart of our worship.</p>
      <div className="beliefs">{beliefs.map(([n, d]) => <div key={n}><h3>{n}</h3><p>{d}</p></div>)}</div>
      <a className="text" href="https://www.adventist.org/beliefs/" target="_blank" rel="noreferrer">Read all the Adventist beliefs</a>
    </div></section>

    <section id="ministries"><div className="wrap split">
      <div><h2>There is a place for you here</h2><p className="lead">Our ministries bring people together during the week as well as on Sabbath.</p></div>
      <ul className="ministries">{ministries.map(([n, d]) => <li key={n}><h3>{n}</h3><p>{d}</p></li>)}</ul>
    </div></section>

    <section id="find" className="find"><div className="wrap bar">
      <div><h2>Find us</h2><address>Van der Stel Street<br />Kabega Park, Gqeberha</address></div><Directions />
    </div></section>
  </main>
  <footer><div className="wrap">Kabega Park Seventh-day Adventist Church, Gqeberha</div></footer>
</>
createRoot(document.getElementById('root')).render(<App />)
