import { useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Cloud, Handshake, Mail, Phone, UserRound } from 'lucide-react';
import { TECH_ICONS } from './techIcons';

/* ------------------------------------------------------------------ */
/* Content (from resume)                                               */
/* ------------------------------------------------------------------ */

const PROFILE = {
  first: 'Karthik',
  last: 'Reddy',
  fullName: 'Venkata Naga Karthik Reddy Bodapati',
  title: 'AI Developer',
  subtitle: '& Full Stack Developer',
  intro:
    'Hi! I’m Karthik, an AI Developer at Synycs Group building VERINUM, an AI-powered financial audit workspace. I enjoy turning real problems into clean, secure web applications.',
  email: 'karthikreddybodapati@gmail.com',
  phone: '+91 7207120349',
  location: 'Guntur, Andhra Pradesh',
  github: 'https://github.com/karthikreddy802',
  linkedin: 'https://linkedin.com/in/venkata-naga-karthik-reddy-bodapati-051220234',
  resume: '/Venkata_Naga_Karthik_Reddy_Bodapati_Resume.pdf',
  // Put your photo in the public folder with this name (a cut-out PNG with a
  // transparent background looks best). Until then a placeholder is shown.
  photo: '/profile.png',
};

const ABOUT =
  'I’m a full stack and AI developer with 2+ years of hands-on experience in Python, Django REST Framework, FastAPI, React.js, SQL, Docker and AWS. At Synycs Group, for our client Mphasis, I work on VERINUM, building role-based dashboards, access control, the Evidence Graph and database-backed financial metrics. Before that I built an LMS portal for SSSIT Computer Education, and I’ve led academic and placement platforms from idea to production.';

const PROJECTS = [
  {
    id: 'verinum',
    name: 'VERINUM',
    status: 'Work in progress',
    text: 'AI-powered financial audit workspace for our client Mphasis, with role-based dashboards, RBAC and an Evidence Graph for traceable audits.',
    details: [
      'User flows and role-based dashboards for each organizational role.',
      'Authentication, authorization and role-based access control.',
      'Evidence Graph linking financial records to supporting evidence.',
      'Overall Stats dashboard built on database-backed metrics.',
    ],
    tags: ['React', 'Tailwind CSS', 'Python', 'FastAPI', 'PostgreSQL', 'Supabase', 'Neo4j', 'AWS S3', 'GitLab'],
  },
  {
    id: 'placement',
    name: 'Placement Management System',
    status: 'Work finished',
    text: 'College-adopted placement platform for students, companies and coordinators, which I led from development to production.',
    details: [
      'Job postings with eligibility criteria, CTC and deadlines.',
      'Application status tracking with automatic email updates.',
      'Admin analytics for selections, applicants and active drives.',
    ],
    tags: ['Django REST', 'React', 'MySQL', 'Docker', 'AWS EC2', 'JWT'],
  },
  {
    id: 'student-portfolio',
    name: 'Student Task & Portfolio Repository',
    status: 'Work finished',
    text: 'Academic platform where a local AI model writes portfolio content such as bios, skill summaries and resume descriptions.',
    details: [
      '15+ REST API endpoints with JWT role-based access.',
      'Ollama (Gemma 2B / LLaMA 3) with a three-tier fallback.',
      '5 data models and 22 React pages, deployed with Docker on Render and Railway.',
    ],
    tags: ['Django REST', 'React', 'MySQL', 'Ollama', 'Docker', 'Render', 'Railway'],
  },
  {
    id: 'lms',
    name: 'SSSIT LMS Portal',
    status: 'Work finished',
    text: 'A complete Learning Management System for SSSIT Computer Education, built during my internship.',
    details: [
      'Institute requirements turned into course and learner workflows.',
      'Frontend workflows connected to backend logic and the database.',
      'Tested end to end for usability and reliability.',
    ],
    tags: ['Python', 'Django', 'SQL'],
  },
  {
    id: 'exam',
    name: 'Online Examination Platform',
    status: 'Work finished',
    text: 'Full-stack exam system for students and administrators with timed assessments and automatic results.',
    details: ['Timed assessments with secure sign-in.', 'Automatic evaluation and result generation.'],
    tags: ['Django MVT', 'SQLite', 'HTML', 'CSS', 'JavaScript'],
  },
];

const SKILLS = [
  { icon: 'python', name: 'Python' },
  { icon: 'react', name: 'React JS Library' },
  { icon: 'fastapi', name: 'FastAPI' },
  { icon: 'django', name: 'Django REST' },
  { icon: 'postgres', name: 'PostgreSQL' },
  { icon: 'tailwind', name: 'Tailwind' },
  { icon: 'supabase', name: 'Supabase' },
  { icon: 'neo4j', name: 'Neo4j' },
  { icon: 'mysql', name: 'MySQL' },
  { icon: 'docker', name: 'Docker' },
  { icon: 'aws', name: 'AWS EC2 & S3' },
  { icon: 'ollama', name: 'Ollama AI' },
  { icon: 'javascript', name: 'JavaScript' },
  { icon: 'gitlab', name: 'GitLab' },
];

const EXPERIENCE = [
  {
    period: 'Nov 2024 - Apr 2025',
    company: 'SSSIT Computer Education',
    role: 'Full Stack Development Intern',
    text: 'Built a fully functional Learning Management System portal for the institute, connecting user-facing workflows to backend logic and database operations, then testing end to end and refining workflows for usability and reliability.',
  },
  {
    period: 'Apr 2025 - Present',
    company: 'Synycs Group (Client: Mphasis)',
    role: 'AI Developer',
    text: 'Contributing to VERINUM, an AI-powered financial audit workspace, in a 10-member team. Building role-based dashboards, authentication and RBAC, the Evidence Graph interface and the Overall Stats dashboard with React, FastAPI, PostgreSQL, Supabase and Neo4j. Also built chatbots with LangChain and RAG, trained models in PyTorch and Keras, and fine-tuned Qwen 3.6 with LoRA.',
  },
];

// Horizontal education timeline. Years are positions on the axis.
const YEARS = [2021, 2022, 2023, 2024, 2025, 2026];
const EDUCATION = [
  { title: 'Courses and Certifications', place: 'NPTEL, HackerRank, Cambridge', start: 2021, end: 2026 },
  { title: 'B.Tech, Electronics & Communication', place: 'Vignan’s Foundation for Science, Technology and Research', start: 2021, end: 2025 },
  { title: 'Python Full Stack Development (Grade A)', place: 'SSSIT Computer Education', start: 2024, end: 2025 },
  { title: 'AI Internship Completion', place: 'Certificate, May 2026', start: 2025, end: 2026 },
];

/* ------------------------------------------------------------------ */
/* Icons                                                               */
/* ------------------------------------------------------------------ */

const LinkedinIcon = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45Z" />
  </svg>
);

function TechIcon({ name, size = 64 }) {
  if (name === 'aws') return <Cloud size={size} strokeWidth={1.4} aria-hidden="true" />;
  const icon = TECH_ICONS[name];
  if (!icon) return null;
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d={icon.path} />
    </svg>
  );
}

const GithubIcon = ({ size = 16 }) => <TechIcon name="github" size={size} />;

function TalkButton({ className = '', children = 'Let’s Talk!' }) {
  return (
    <a href="#contact" className={`talk ${className}`}>
      {children}
      <Handshake size={16} aria-hidden="true" />
    </a>
  );
}

function SectionHead({ kicker, title, talk = true }) {
  return (
    <div className="section-head">
      <div>
        <p className="kicker">{kicker}</p>
        <h2>{title}</h2>
      </div>
      {talk && <TalkButton />}
    </div>
  );
}

/* Photo with a placeholder until /profile.png exists */
function Photo({ className = '' }) {
  const [failed, setFailed] = useState(false);
  if (failed) {
    return (
      <div className={`photo-placeholder ${className}`} role="img" aria-label="Photo placeholder">
        <svg viewBox="0 0 200 240" preserveAspectRatio="xMidYMax meet">
          <defs>
            <linearGradient id={`sil-${className}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#d7dae6" />
              <stop offset="1" stopColor="#7d8299" />
            </linearGradient>
          </defs>
          <circle cx="100" cy="78" r="44" fill={`url(#sil-${className})`} />
          <path d="M18 240c0-52 36-92 82-92s82 40 82 92Z" fill={`url(#sil-${className})`} />
        </svg>
      </div>
    );
  }
  return (
    <img
      src={PROFILE.photo}
      alt="Karthik Reddy"
      className={`photo ${className}`}
      onError={() => setFailed(true)}
    />
  );
}

/* Project thumbnail: /projects/<id>.png if present, otherwise a code-style placeholder */
function Thumb({ project }) {
  const [failed, setFailed] = useState(false);
  if (!failed) {
    return (
      <img
        className="thumb"
        src={`/projects/${project.id}.png`}
        alt={`${project.name} screenshot`}
        onError={() => setFailed(true)}
      />
    );
  }
  return (
    <div className="thumb thumb-placeholder" aria-hidden="true">
      <div className="code-lines">
        {[72, 48, 86, 34, 64, 52, 78, 40].map((w, i) => (
          <span key={i} style={{ width: `${w}%`, marginLeft: `${(i % 3) * 8}%` }} />
        ))}
      </div>
      <span className="thumb-label">{project.name.split(' ')[0]}</span>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Sections                                                            */
/* ------------------------------------------------------------------ */

function Header() {
  const [open, setOpen] = useState(false);
  const links = [
    ['#top', 'Home'],
    ['#about', 'About me'],
    ['#projects', 'Projects'],
    ['#skills', 'Skills'],
    ['#experience', 'Experience'],
    ['#education', 'Education'],
  ];
  return (
    <header className="site-header">
      <div className="wrap header-inner">
        <a href="#top" className="logo" aria-label="Karthik Reddy, home">
          K<span>R</span>
        </a>
        <nav className={`nav${open ? ' is-open' : ''}`} aria-label="Sections">
          {links.map(([href, label]) => (
            <a key={href} href={href} onClick={() => setOpen(false)}>
              {label}
            </a>
          ))}
        </nav>
        <div className="header-actions">
          <TalkButton className="talk-solid" />
          <button
            type="button"
            className="menu-btn"
            aria-expanded={open}
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((o) => !o)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero" id="top">
      <div className="wrap hero-inner">
        <div className="hero-copy">
          <ul className="socials">
            <li>
              <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
                <LinkedinIcon size={14} />
              </a>
            </li>
            <li>
              <a href={PROFILE.github} target="_blank" rel="noreferrer" aria-label="GitHub">
                <GithubIcon size={14} />
              </a>
            </li>
            <li>
              <a href={`mailto:${PROFILE.email}`} aria-label="Email">
                <Mail size={14} />
              </a>
            </li>
          </ul>
          <h1>{PROFILE.title}</h1>
          <p className="hero-sub">{PROFILE.subtitle}</p>
          <p className="hero-intro">{PROFILE.intro}</p>
        </div>

        <div className="hero-photo">
          <div className="hero-circle" aria-hidden="true" />
          <Photo className="hero-img" />
        </div>

        <p className="hero-name" aria-label={`${PROFILE.first} ${PROFILE.last}`}>
          <span className="solid">{PROFILE.first}</span>
          <span className="outline">{PROFILE.last}</span>
        </p>
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="section" id="about">
      <div className="wrap about">
        <div>
          <p className="kicker">More</p>
          <h2>About me</h2>
        </div>
        <div className="about-body">
          <p>{ABOUT}</p>
          <div className="about-actions">
            <TalkButton className="talk-outline" />
            <a className="talk talk-outline" href={PROFILE.resume} download>
              Resume
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Projects() {
  const [showAll, setShowAll] = useState(false);
  const [openId, setOpenId] = useState(null);
  const list = showAll ? PROJECTS : PROJECTS.slice(0, 3);

  return (
    <section className="section" id="projects">
      <div className="wrap">
        <SectionHead kicker="My Last" title="Projects" />
        <ul className="project-list">
          {list.map((p) => {
            const open = openId === p.id;
            return (
              <li key={p.id} className="project">
                <Thumb project={p} />
                <div className="project-main">
                  <div className="project-title">
                    <h3>{p.name}</h3>
                    <span className={`status${p.status === 'Work in progress' ? ' is-live' : ''}`}>{p.status}</span>
                  </div>
                  <p>{p.text}</p>
                  {open && (
                    <div className="project-more" id={`more-${p.id}`}>
                      <ul>
                        {p.details.map((d) => (
                          <li key={d}>{d}</li>
                        ))}
                      </ul>
                      <ul className="tags">
                        {p.tags.map((t) => (
                          <li key={t}>{t}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
                <button
                  type="button"
                  className="know-more"
                  aria-expanded={open}
                  aria-controls={`more-${p.id}`}
                  onClick={() => setOpenId(open ? null : p.id)}
                >
                  {open ? 'Show less' : 'Know more'}
                  <ArrowRight size={14} className={open ? 'rot' : ''} aria-hidden="true" />
                </button>
              </li>
            );
          })}
        </ul>
        <div className="center">
          <button type="button" className="pill-outline" onClick={() => setShowAll((s) => !s)}>
            {showAll ? 'View Less' : 'View More'}
          </button>
        </div>
      </div>
    </section>
  );
}

function Skills() {
  const track = useRef(null);
  const scroll = (dir) => {
    const el = track.current;
    if (!el) return;
    const card = el.querySelector('.skill-card');
    const step = card ? card.offsetWidth + 20 : 260;
    el.scrollBy({ left: dir * step * 2, behavior: 'smooth' });
  };

  return (
    <section className="section" id="skills">
      <div className="wrap">
        <SectionHead kicker="My coding" title="Skills" />
        <ul className="skills-track" ref={track}>
          {SKILLS.map((s) => (
            <li key={s.name} className="skill-card">
              <TechIcon name={s.icon} size={72} />
              <span>{s.name}</span>
            </li>
          ))}
        </ul>
        <div className="carousel-btns">
          <button type="button" onClick={() => scroll(-1)} aria-label="Previous skills">
            <ArrowLeft size={14} />
          </button>
          <button type="button" onClick={() => scroll(1)} aria-label="Next skills">
            <ArrowRight size={14} />
          </button>
        </div>
      </div>
    </section>
  );
}

function Statement() {
  return (
    <section className="statement">
      <div className="wrap statement-inner">
        <p>
          I’ve worked in a 10-member team building <em>AI-powered audit software</em>, leading projects, building
          features and shipping them to production.
        </p>
        <div className="statement-icon" aria-hidden="true">
          <UserRound size={44} strokeWidth={2.2} />
        </div>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section className="section" id="experience">
      <div className="wrap">
        <SectionHead kicker="My Job" title="Experience" />
        <ol className="exp">
          {EXPERIENCE.map((e) => (
            <li key={e.role} className="exp-item">
              <div className="exp-when">
                <p className="exp-period">{e.period}</p>
                <p className="exp-company">{e.company}</p>
              </div>
              <div className="exp-dot" aria-hidden="true" />
              <div className="exp-what">
                <h3>{e.role}</h3>
                <p>{e.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Education() {
  const min = YEARS[0];
  const max = YEARS[YEARS.length - 1];
  const pos = (y) => `${((y - min) / (max - min)) * 100}%`;

  return (
    <section className="section" id="education">
      <div className="wrap">
        <SectionHead kicker="My current" title="Education" />
        <div className="edu">
          <div className="edu-axis">
            {YEARS.map((y) => (
              <span key={y} className="edu-year" style={{ left: pos(y) }}>
                <span className="edu-year-label">{y}</span>
                <span className="edu-year-dot" />
              </span>
            ))}
          </div>
          <div className="edu-grid" aria-hidden="true">
            {YEARS.map((y) => (
              <span key={y} style={{ left: pos(y) }} />
            ))}
          </div>
          <ul className="edu-bars">
            {EDUCATION.map((e) => (
              <li key={e.title} style={{ marginLeft: pos(e.start), width: `calc(${pos(e.end)} - ${pos(e.start)})` }}>
                <p className="edu-title">{e.title}</p>
                <p className="edu-place">{e.place}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const update = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio enquiry from ${form.name}`);
    const body = encodeURIComponent(`${form.message}\n\n${form.name}\n${form.email}`);
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section className="section" id="contact">
      <div className="wrap">
        <div className="contact-card">
          <div className="contact-photo">
            <div className="contact-circle" aria-hidden="true" />
            <Photo className="contact-img" />
          </div>
          <div className="contact-body">
            <p className="kicker">Do you need anything?</p>
            <h2>Let’s Have a Call!</h2>
            <form onSubmit={submit} className="contact-form">
              <label className="sr-only" htmlFor="c-name">
                Your name
              </label>
              <input id="c-name" required placeholder="Enter your name" value={form.name} onChange={update('name')} />
              <label className="sr-only" htmlFor="c-email">
                Your email address
              </label>
              <input
                id="c-email"
                type="email"
                required
                placeholder="Enter your email address"
                value={form.email}
                onChange={update('email')}
              />
              <label className="sr-only" htmlFor="c-msg">
                Your message
              </label>
              <textarea
                id="c-msg"
                required
                rows={4}
                placeholder="Tell me more about your project..."
                value={form.message}
                onChange={update('message')}
              />
              <button type="submit" className="submit">
                Let’s Talk!
              </button>
            </form>
            <ul className="contact-socials">
              <li>
                <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
                  <LinkedinIcon />
                </a>
              </li>
              <li>
                <a href={PROFILE.github} target="_blank" rel="noreferrer" aria-label="GitHub">
                  <GithubIcon />
                </a>
              </li>
              <li>
                <a href={`tel:${PROFILE.phone.replace(/\s/g, '')}`} aria-label="Phone">
                  <Phone size={16} />
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

export default function App() {
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <About />
        <Projects />
        <Skills />
        <Statement />
        <Experience />
        <Education />
        <Contact />
      </main>
      <footer className="site-footer">
        <div className="wrap footer-inner">
          <a href="#top" className="logo logo-circle" aria-label="Back to top">
            K<span>R</span>
          </a>
          <p>
            {PROFILE.first} {PROFILE.last}. {new Date().getFullYear()}. All rights reserved
          </p>
        </div>
      </footer>
    </>
  );
}
