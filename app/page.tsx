"use client";

import { useEffect, useState } from "react";

const projects = [
  {
    id: "tailfinder",
    number: "01",
    title: "Tailfinder",
    type: "Casual mobile game UI system",
    summary: "A playful collection loop built around fast navigation, readable rewards, and a scalable visual language.",
    image: "/work/tailfinder-home.webp",
    detail: "/work/tailfinder-map.webp",
    kit: "/work/tailfinder-kit.webp",
    accent: "#ff7a2f",
    tags: ["Player flow", "Shop UI", "Reward loops", "Component kit"],
  },
  {
    id: "reef-riders",
    number: "02",
    title: "Reef Riders",
    type: "Fishing adventure UI system",
    summary: "An ocean-bright interface balancing progression, equipment depth, daily rewards, and touch-first clarity.",
    image: "/work/reef-riders.webp",
    detail: "/work/reef-riders.webp",
    kit: "/work/reef-riders-kit.webp",
    accent: "#35d9ff",
    tags: ["HUD", "Inventory", "Daily reward", "Design tokens"],
  },
  {
    id: "neon-muse",
    number: "03",
    title: "Neon Muse",
    type: "Fashion game interface",
    summary: "A sharp editorial system where monochrome layouts, neon states, and modular commerce patterns work as one.",
    image: "/work/neon-muse.webp",
    detail: "/work/neon-muse.webp",
    kit: "/work/neon-muse-kit.webp",
    accent: "#b8ff20",
    tags: ["Art direction", "Character UI", "Commerce", "UI library"],
  },
  {
    id: "alien-race",
    number: "04",
    title: "Alien Rush Racers",
    type: "Arcade racing UI concept",
    summary: "A compact, high-energy interface with clear action hierarchy and a production-minded icon and state system.",
    image: "/work/alien-race.webp",
    detail: "/work/alien-race.webp",
    kit: "/work/alien-race-kit.webp",
    accent: "#8d6bff",
    tags: ["Home screen", "HUD icons", "States", "Unity handoff"],
  },
];

const experience = [
  ["2023–2024", "Vibe Valley Marketing", "Graphic Web Designer", "Cross-functional campaign work contributed to 25% month-over-month sales growth."],
  ["2022–2024", "Ju-Ju Serviced Trading Group", "Graphic Web Designer", "Website and app improvements increased engagement by 10% in 2023 and 15% in the first half of 2024."],
  ["2019–2022", "Aquoz Solutions", "Graphic Web Designer · UI/UX", "UI/UX and SEO work supported 5% monthly traffic growth and a 12% sales increase."],
  ["2014–2016", "My Famous Soft", "2D Game Artist", "Created child-friendly educational app assets and aligned visual decisions with learning goals."],
];

export default function Home() {
  const [activeProject, setActiveProject] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && entry.target.classList.add("is-visible")),
      { threshold: 0.12 },
    );
    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const project = projects[activeProject];

  return (
    <main>
      <header className="site-header">
        <a className="monogram" href="#top" aria-label="Back to top"><span>L</span>VQH</a>
        <button className="menu-button" aria-label="Toggle navigation" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
          <span /> <span />
        </button>
        <nav className={menuOpen ? "nav open" : "nav"} aria-label="Main navigation">
          <a href="#work" onClick={() => setMenuOpen(false)}>Work</a>
          <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
          <a href="#experience" onClick={() => setMenuOpen(false)}>Experience</a>
          <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
        </nav>
        <a className="availability" href="mailto:levuquanghoa@gmail.com"><i /> Available for opportunities</a>
      </header>

      <section className="hero" id="top">
        <div className="hero-grid" aria-hidden="true" />
        <div className="hero-copy reveal is-visible">
          <p className="eyebrow">Game UI · Product design · Digital experience</p>
          <h1>Le Vu<br />Quang Hoa</h1>
          <p className="role">Senior UI/UX &amp; <span>Game Interface</span> Designer</p>
          <p className="hero-intro">I design distinctive interfaces and scalable visual systems that turn complex product goals into clear, engaging experiences.</p>
          <div className="proof-row" aria-label="Career highlights">
            <div><strong>14+</strong><span>Years<br />experience</span></div>
            <div><strong>4.0</strong><span>Graduate<br />GPA</span></div>
            <div><strong>15%+</strong><span>Engagement<br />uplift</span></div>
          </div>
          <div className="hero-actions">
            <a className="button button-primary" href="#work">Explore selected work <span>↘</span></a>
            <a className="button button-secondary" href="#contact">Start a conversation <span>→</span></a>
          </div>
        </div>

        <div className="hero-stage reveal is-visible" aria-label="Featured interface work">
          <div className="stage-outline" />
          <div className="stage-card stage-main">
            <img src="/work/reef-riders-kit.webp" alt="Reef Riders interface system and component library" />
          </div>
          <div className="stage-card stage-phone">
            <img src="/work/tailfinder-home.webp" alt="Tailfinder mobile game home screen" />
          </div>
          <div className="stage-card stage-detail">
            <img src="/work/neon-muse.webp" alt="Neon Muse fashion game interface" />
          </div>
          <span className="stage-label label-one">SYSTEM / 04</span>
          <span className="stage-label label-two">PLAYER-FIRST</span>
        </div>
        <a className="scroll-cue" href="#work">Scroll to explore <span>↓</span></a>
      </section>

      <section className="work-section" id="work">
        <div className="section-header reveal">
          <div><p className="eyebrow">Selected case studies</p><h2>Featured work</h2></div>
          <p>Four original interface worlds. Each explores a distinct audience, visual language, and reusable production system.</p>
        </div>

        <div className="project-tabs reveal" role="tablist" aria-label="Select a project">
          {projects.map((item, index) => (
            <button key={item.id} role="tab" aria-selected={activeProject === index} onClick={() => setActiveProject(index)}>
              <span>{item.number}</span>{item.title}
            </button>
          ))}
        </div>

        <article className="case-study reveal" style={{ "--project-accent": project.accent } as React.CSSProperties}>
          <div className="case-copy">
            <p className="case-number">Case study / {project.number}</p>
            <h3>{project.title}</h3>
            <p className="case-type">{project.type}</p>
            <p className="case-summary">{project.summary}</p>
            <div className="tag-list">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
            <div className="case-process">
              <div><b>01</b><span>Frame the player need</span></div>
              <div><b>02</b><span>Build the visual system</span></div>
              <div><b>03</b><span>Prototype core flows</span></div>
              <div><b>04</b><span>Prepare scalable handoff</span></div>
            </div>
          </div>
          <div className="case-gallery">
            <figure className="gallery-primary"><img key={project.image} src={project.image} alt={`${project.title} main interface`} /></figure>
            <figure><img key={project.detail} src={project.detail} alt={`${project.title} supporting screen`} /></figure>
            <figure><img key={project.kit} src={project.kit} alt={`${project.title} component system`} /></figure>
          </div>
        </article>

        <div className="digital-work reveal">
          <div className="digital-copy">
            <p className="eyebrow">Beyond game interfaces</p>
            <h3>Digital products designed to perform.</h3>
            <p>My web and e-commerce work connects brand clarity, interaction design, and commercial goals. That experience shapes how I approach hierarchy, conversion, accessibility, and measurable results.</p>
            <div className="outcomes">
              <div><strong>25%</strong><span>Monthly sales growth contribution</span></div>
              <div><strong>12%</strong><span>Sales increase after UI/SEO work</span></div>
              <div><strong>5%</strong><span>Monthly traffic improvement</span></div>
            </div>
          </div>
          <div className="web-collage"><img src="/work/ab-landing.webp" alt="Responsive web and e-commerce landing page design" /><img src="/work/ecommerce.webp" alt="E-commerce interface design" /></div>
        </div>
      </section>

      <section className="about-section" id="about">
        <div className="about-intro reveal">
          <p className="eyebrow">Profile</p>
          <h2>Design judgment shaped across disciplines and cultures.</h2>
        </div>
        <div className="about-grid reveal">
          <div className="about-mark"><img src="/work/hoa-mark.webp" alt="Le Vu Quang Hoa personal mark" /></div>
          <div className="about-copy">
            <p>Based in Niagara Falls, Ontario, I bring more than 14 years of experience across Vietnam, the Philippines, Cambodia, and Canada. My path from urban planning to graphic design, web products, and game interfaces gives me a practical systems perspective: understand the environment, clarify the user journey, then make every visual decision serve it.</p>
            <p>I am completing a Master of Arts in Digital Media and Global Communication at the University of Niagara Falls Canada, where I maintain a 4.0 GPA and received a $1,000 academic excellence scholarship.</p>
            <div className="capabilities">
              <span>Game UI systems</span><span>Responsive UI/UX</span><span>Figma prototypes</span><span>Adobe Creative Suite</span><span>Visual direction</span><span>AI-assisted workflows</span><span>HTML / CSS / JavaScript</span><span>Production handoff</span>
            </div>
          </div>
        </div>
      </section>

      <section className="experience-section" id="experience">
        <div className="section-header reveal"><div><p className="eyebrow">Career</p><h2>Selected experience</h2></div><p>Creative execution connected to teams, audiences, and business outcomes.</p></div>
        <div className="timeline reveal">
          {experience.map(([year, company, role, result]) => (
            <article key={company}><span>{year}</span><div><p>{company}</p><h3>{role}</h3></div><p>{result}</p></article>
          ))}
        </div>
        <div className="education reveal">
          <p className="eyebrow">Education</p>
          <div><span>In progress</span><h3>MA, Digital Media &amp; Global Communication</h3><p>University of Niagara Falls Canada · 4.0 GPA</p></div>
          <div><span>Completed 2025</span><h3>Postgraduate Certificate, Business Management</h3><p>Saskatchewan Polytechnic</p></div>
          <div><span>Completed 2010</span><h3>Bachelor&apos;s Degree, Urban Planning</h3><p>Ho Chi Minh City University of Architecture</p></div>
        </div>
      </section>

      <section className="contact-section" id="contact">
        <div className="contact-inner reveal">
          <p className="eyebrow">Have a project or opportunity?</p>
          <h2>Let&apos;s build something people remember.</h2>
          <a href="mailto:levuquanghoa@gmail.com">levuquanghoa@gmail.com <span>↗</span></a>
          <p>Niagara Falls, Ontario · Open to UI/UX, game interface, web design, and creative collaboration.</p>
        </div>
      </section>

      <footer><a className="monogram" href="#top"><span>L</span>VQH</a><p>© 2026 Le Vu Quang Hoa. Designed for clarity, built with intent.</p><a href="#top">Back to top ↑</a></footer>
    </main>
  );
}
