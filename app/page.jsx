import Link from "next/link";
import Reveal from "@/components/Reveal";
import ContactForm from "@/components/ContactForm";
import { services, processSteps, tools, principles } from "@/lib/content";
import { getPublicProjects } from "@/lib/content-server";
import { CONTACT_EMAIL } from "@/lib/site";

function Dashboard() {
  return (
    <div
      className="dashboard"
      role="img"
      aria-label="Illustrative analytics dashboard showing revenue, churn and order KPIs trending upward"
    >
      <div className="dash-head">
        <span className="dash-title">Business overview</span>
        <span className="dash-live"><span className="dot"></span>Live view</span>
      </div>
      <div className="kpi-row">
        <div className="kpi">
          <span className="kpi-label">Revenue</span>
          <span className="kpi-value">$284.6k</span>
          <span className="kpi-delta up">▲ 12.4% vs last qtr</span>
        </div>
        <div className="kpi">
          <span className="kpi-label">Churn</span>
          <span className="kpi-value">2.1%</span>
          <span className="kpi-delta up">▼ 0.4 pts</span>
        </div>
        <div className="kpi">
          <span className="kpi-label">Orders</span>
          <span className="kpi-value">12,847</span>
          <span className="kpi-delta up">▲ 8.1%</span>
        </div>
      </div>
      <svg className="dash-chart" viewBox="0 0 520 190" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient id="fill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#2dd4bf" stopOpacity=".35" />
            <stop offset="100%" stopColor="#2dd4bf" stopOpacity="0" />
          </linearGradient>
        </defs>
        <g className="grid-lines">
          <line x1="0" y1="40" x2="520" y2="40" />
          <line x1="0" y1="90" x2="520" y2="90" />
          <line x1="0" y1="140" x2="520" y2="140" />
        </g>
        <path className="area" d="M0,150 C70,140 110,110 170,118 C230,126 270,80 330,84 C390,88 440,45 520,38 L520,190 L0,190 Z" fill="url(#fill)" />
        <path className="line" d="M0,150 C70,140 110,110 170,118 C230,126 270,80 330,84 C390,88 440,45 520,38" fill="none" />
        <circle className="point" cx="330" cy="84" r="5" />
      </svg>
      <div className="dash-foot">
        <span>Jan</span><span>Mar</span><span>May</span><span>Jul</span><span>Sep</span><span>Nov</span>
      </div>
      <p className="dash-note">Illustrative dashboard</p>
    </div>
  );
}

export const dynamic = "force-dynamic";

export default async function Home() {
  const projectList = await getPublicProjects();
  return (
    <>
      {/* Hero */}
      <section className="hero" id="top">
        <div className="container hero-grid">
          <Reveal className="hero-copy">
            <p className="eyebrow">Data analysis · Dashboards · KPI reporting</p>
            <h1>Data that turns into <em>decisions.</em></h1>
            <p className="lead">
              Sigma Analytics helps growing teams replace spreadsheet chaos with one trusted view
              of the numbers — clear dashboards, honest analysis, and reports people actually open.
            </p>
            <div className="hero-actions">
              <Link className="btn btn-primary" href="#work">See the work</Link>
              <Link className="btn btn-ghost" href="#process">How it works</Link>
            </div>
            <ul className="hero-points">
              <li>One source of truth for your KPIs</li>
              <li>Built in SQL, Python &amp; your BI tool of choice</li>
              <li>Decision-ready, handed over with documentation</li>
            </ul>
          </Reveal>
          <Reveal>
            <Dashboard />
          </Reveal>
        </div>
      </section>

      {/* Services */}
      <section className="section" id="services">
        <div className="container">
          <Reveal>
            <p className="eyebrow">What Sigma does</p>
            <h2>Analytics services, end to end</h2>
            <p className="section-intro">
              From raw source data to a dashboard your leadership team trusts in the Monday meeting.
            </p>
          </Reveal>
          <div className="card-grid">
            {services.map((s) => (
              <Reveal as="article" className="card" key={s.title}>
                <span className="card-icon" aria-hidden="true">{s.icon}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
                <ul>
                  {s.points.map((p) => <li key={p}>{p}</li>)}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Work */}
      <section className="section section-alt" id="work">
        <div className="container">
          <Reveal>
            <p className="eyebrow">Selected work</p>
            <h2>Projects that replaced guesswork</h2>
            <p className="section-intro">
              Sample engagements showing the shape of the work. Swap in client projects — same
              format, real numbers — as they land.
            </p>
          </Reveal>
          <div className="work-grid">
            {projectList.map((p) => (
              <Reveal as="article" className="work-card" key={p.slug}>
                <div className={`mini-chart bars${p.chartClass}`} aria-hidden="true">
                  {p.bars.map((h, i) => (
                    <span key={i} style={{ "--h": `${h}%` }}></span>
                  ))}
                </div>
                <h3>{p.title}</h3>
                <p className="work-problem">{p.problem}</p>
                <p>{p.summary}</p>
                <p className="work-result">{p.result}</p>
                <ul className="tags">
                  {p.tags.map((t) => <li key={t}>{t}</li>)}
                </ul>
                <Link className="work-readmore" href={`/work/${p.slug}`}>
                  Read the case study →
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="section" id="process">
        <div className="container">
          <Reveal>
            <p className="eyebrow">How engagements run</p>
            <h2>Four steps to a trusted number</h2>
          </Reveal>
          <ol className="steps">
            {processSteps.map((s) => (
              <Reveal as="li" key={s.num}>
                <span className="step-num">{s.num}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </Reveal>
            ))}
          </ol>
          <Reveal>
            <ul className="tools" aria-label="Tools Sigma Analytics works with">
              {tools.map((t) => <li key={t}>{t}</li>)}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* About */}
      <section className="section section-alt" id="about">
        <div className="container about-grid">
          <Reveal>
            <p className="eyebrow">About Sigma</p>
            <h2>Σ — the sum of the parts</h2>
          </Reveal>
          <Reveal>
            <p>
              <strong>Sigma Analytics</strong> is an independent analytics practice. The name says
              what we do: take scattered parts — systems, spreadsheets, extracts — and sum them
              into one coherent picture of the business.
            </p>
            <ul className="principles">
              {principles.map((pr) => (
                <li key={pr.strong}>
                  <strong>{pr.strong}</strong> {pr.rest}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* Contact */}
      <section className="section" id="contact">
        <div className="container contact-grid">
          <Reveal>
            <p className="eyebrow">Start a project</p>
            <h2>Tell us the decision<br />you need to make.</h2>
            <p className="lead">
              A dashboard, a one-off analysis, or a regular KPI pack — describe the question and
              Sigma will reply with next steps.
            </p>
            <p className="contact-alt">
              Prefer email? <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
            </p>
          </Reveal>
          <Reveal>
            <ContactForm contactEmail={CONTACT_EMAIL} />
          </Reveal>
        </div>
      </section>
    </>
  );
}
