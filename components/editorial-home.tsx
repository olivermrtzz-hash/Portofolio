"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { OceanWave } from "@/components/ocean-wave";
import { SocialIcon } from "@/components/social-icon";

const projects = [
  {
    title: "Electus ATS",
    category: "Mobile App • Front-end Development",
    filterCategory: "mobile",
    description: "Built Flutter interfaces for managing and reviewing applicants in an Applicant Tracking System.",
    image: "/electus.png",
    alt: "Electus Applicant Tracking System mobile interfaces",
    width: 507,
    height: 516,
    tags: ["Flutter", "Team Project"],
    href: "https://github.com/OlanIsm/Electus-PROJECT",
    linkLabel: "View Repository",
    contain: true,
  },
  {
    title: "Nerdius RPG Quiz Game",
    category: "Game Development • Personal Project",
    filterCategory: "web",
    description: "Developing an RPG-style quiz game where each answer drives the gameplay.",
    image: "/nerdius.jpeg",
    alt: "Nerdius RPG quiz gameplay and question interface",
    width: 503,
    height: 706,
    tags: ["RPG Quiz", "In Development"],
    href: "https://github.com/OlanIsm/Nerdius",
    linkLabel: "View Repository",
    contain: true,
  },
  {
    title: "V-Phone",
    category: "Web Design • Coming Soon",
    filterCategory: "web",
    description: "A smartphone website concept with product, promotion, registration, and team pages. Details and a repository link will be available soon.",
    image: "/vphone.png",
    alt: "V-Phone website with ocean-themed interface",
    width: 1919,
    height: 900,
    tags: ["Web", "Coming Soon"],
  },
  {
    title: "Genshin Import",
    category: "Quality Assurance • Academic Project",
    filterCategory: "qa",
    description: "Reviewed assignment requirements, cleaned up incorrect code, and fixed bugs for a Genshin marketplace project.",
    image: "/genshin.jpeg",
    alt: "Genshin Import marketplace mobile interface",
    width: 640,
    height: 1386,
    tags: ["QA Testing", "Bug Fixing"],
    href: "https://github.com/olivermrtzz-hash/Genshin-Import",
    linkLabel: "View Repository",
    contain: true,
  },
  {
    title: "LMS Usability Research",
    category: "Academic Research • UX Evaluation",
    filterCategory: "qa",
    description: "Compared two LMS interface variants using A/B testing, SUS, NASA-TLX, and task completion timers.",
    image: "/rm.png",
    alt: "First page of LMS usability research paper",
    width: 791,
    height: 637,
    tags: ["A/B Testing", "SUS", "NASA-TLX"],
    href: "https://docs.google.com/document/d/1pTSe92D4kLMHsbKOmHNz-xAHdV1i4IVVQH_EsrShKe4/edit?usp=sharing",
    linkLabel: "Read Research",
  },
  {
    title: "Laundry Customer Service",
    category: "Customer Service • Order Handling",
    filterCategory: "web",
    description: "Handled customer orders and direct daily communication for seven years.",
    image: "/laundry.png",
    alt: "Ollie Laundry storefront",
    width: 602,
    height: 647,
    tags: ["Customer Service", "7 Years"],
  },
  {
    title: "Public Speaking at SMA Budhi Dharma",
    category: "Community Work • Teach For Indonesia",
    filterCategory: "web",
    description: "Presented a session on public speaking and effective learning with Teach For Indonesia at SMA Budhi Dharma.",
    image: "/budhi.jpeg",
    alt: "Public speaking session at SMA Budhi Dharma",
    width: 1600,
    height: 900,
    tags: ["Public Speaking", "Effective Learning"],
    wide: true,
  },
];

const experiences = [
  {
    title: "Front-end Developer, Electus ATS",
    period: "Academic Project",
    description: "Built the Flutter interface used to manage and review applicants.",
    tags: ["Flutter", "Front-end"],
  },
  {
    title: "LMS Usability Research",
    period: "Research Methodology",
    description: "Ran A/B tests and measured usability, cognitive load, and task completion time.",
    tags: ["A/B Testing", "SUS", "NASA-TLX"],
  },
  {
    title: "Customer Service, Laundry",
    period: "7 Years",
    description: "Received and handled customer orders while communicating directly with customers every day.",
    tags: ["Order Handling", "Communication"],
  },
];

const skillGroups = [
  { title: "Programming Languages", skills: ["C", "Java", "JavaScript", "Python", "TypeScript"] },
  { title: "Web & Backend", skills: ["HTML", "Node.js", "Express", "NestJS"] },
  { title: "Mobile & Data", skills: ["Flutter", "MySQL"] },
  { title: "Quality & Research", skills: ["Selenium", "QA Testing", "UX Research"] },
  { title: "Communication", skills: ["Public Speaking", "Customer Service"] },
];

const highlights = [
  { value: "BINUS", label: "Computer Science student" },
  { value: "Mobile + Web", label: "Application development focus" },
  { value: "QA + UX", label: "Testing and user research" },
  { value: "7 Years", label: "Customer service experience" },
];

const filterOptions = [
  { value: "all", label: "All Projects" },
  { value: "mobile", label: "Mobile" },
  { value: "web", label: "Web" },
  { value: "qa", label: "QA & Research" },
];

export function EditorialHome() {
  const [filter, setFilter] = useState<"all" | "mobile" | "web" | "qa">("all");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("reveal-visible");
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -10% 0px" }
    );

    const elements = document.querySelectorAll(".reveal");
    elements.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight && rect.bottom > 0) {
        el.classList.add("reveal-visible");
      }
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <>
      <section id="top" className="home-hero reveal" aria-labelledby="hero-title">
        <div className="hero-inner">
          <div className="hero-copy">
            <p className="hero-badge">Software Engineering & QA</p>
            <h1 className="hero-title" id="hero-title"><span className="hero-title-main">What I&apos;ve Built</span> & <span>Engineered.</span></h1>
            <p className="hero-description">
              I&apos;m a BINUS student developing mobile and web applications, learning through team projects, research, and QA experience.
            </p>
            <div className="home-cta-row" aria-label="Primary actions">
              <a className="home-cta-primary" href="#projects">View Projects</a>
              <a className="home-cta-secondary" href="#contact">Contact Me</a>
            </div>
            <div className="social-links" aria-label="Social links">
              <a href="https://github.com/olivermrtzz-hash" target="_blank" rel="noopener noreferrer" aria-label="GitHub, opens in a new tab"><SocialIcon name="github" />GitHub</a>
              <a href="https://instagram.com/olivermrtz_" target="_blank" rel="noopener noreferrer" aria-label="Instagram, opens in a new tab"><SocialIcon name="instagram" />Instagram</a>
            </div>
          </div>

          <figure className="hero-portrait-card">
            <div className="hero-portrait">
              <img
                src="/mukagwe2.jpeg"
                alt="Portrait of Oliver Martinez"
                width={1201}
                height={1600}
                loading="eager"
                decoding="async"
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
            </div>
            <figcaption className="hero-portrait-caption">
              <div>
                <strong>Oliver Martinez</strong>
                <span>Computer Science • BINUS</span>
              </div>
              <span>Jakarta, ID</span>
            </figcaption>
          </figure>
        </div>
      </section>

      <section id="projects" className="home-section reveal" aria-labelledby="projects-title">
        <header className="section-heading">
          <div>
            <p className="section-kicker">Selected work</p>
            <h2 id="projects-title">Projects & Practical Work</h2>
          </div>
          <p>Application development, quality assurance, research, and community work.</p>
        </header>

        <div className="project-filter-tabs">
          {filterOptions.map((option) => (
            <button
              key={option.value}
              type="button"
              className={`project-filter-tab ${filter === option.value ? "active" : ""}`}
              onClick={() => setFilter(option.value as "all" | "mobile" | "web" | "qa")}
              aria-pressed={filter === option.value}
            >
              {option.label}
            </button>
          ))}
        </div>

        <div className="projects-grid">
          {projects.map((project, index) => {
            const show = filter === "all" || project.filterCategory === filter;
            return (
              <article
                key={project.title}
                className={
                  `project-card ${project.wide ? "project-card-wide" : ""} project-card-filter reveal ${
                    show ? "filter-in" : "filter-out"
                  }`
                }
                style={{ transitionDelay: `${index * 70}ms` }}
                data-filter-category={project.filterCategory}
              >
                <div className={project.contain ? "project-image project-image-contain" : "project-image"}>
                  <Image
                    src={project.image}
                    alt={project.alt}
                    width={project.width}
                    height={project.height}
                    sizes="(max-width: 767px) 100vw, (max-width: 1200px) 50vw, 34vw"
                  />
                </div>
                <div className="project-body">
                  <p className="project-category">{project.category}</p>
                  <h3>{project.title}</h3>
                  <p className="project-description">{project.description}</p>
                  <footer className="project-footer">
                    <div className="project-tags" aria-label={`${project.title} technologies and topics`}>
                      {project.tags.map((tag) => <span key={tag}>{tag}</span>)}
                    </div>
                    {project.href ? (
                      <a className="project-link" href={project.href} target="_blank" rel="noopener noreferrer" aria-label={`${project.linkLabel} for ${project.title}, opens in a new tab`}>
                        {project.linkLabel}<span aria-hidden="true">↗</span>
                      </a>
                    ) : project.title === "V-Phone" ? <span className="project-status">Coming Soon</span> : null}
                  </footer>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <div className="home-split">
        <section id="experience" className="home-section reveal" aria-labelledby="experience-title">
          <header className="section-heading">
            <div>
              <p className="section-kicker">Selected experience</p>
              <h2 id="experience-title">Experience</h2>
            </div>
            <a className="section-link" href="/experience">View Full Experience<span aria-hidden="true">→</span></a>
          </header>
          <div className="home-card-list">
            {experiences.map((experience, index) => (
              <article className="home-list-card reveal" key={experience.title} style={{ transitionDelay: `${index * 70}ms` }}>
                <div className="home-list-card-head">
                  <h3>{experience.title}</h3>
                  <span>{experience.period}</span>
                </div>
                <p>{experience.description}</p>
                <div className="project-tags">
                  {experience.tags.map((tag) => <span key={tag}>{tag}</span>)}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="skills" className="home-section reveal" aria-labelledby="skills-title">
          <header className="section-heading">
            <div>
              <p className="section-kicker">Technical toolkit</p>
              <h2 id="skills-title">Skills</h2>
            </div>
            <a className="section-link" href="/skills">View All Skills<span aria-hidden="true">→</span></a>
          </header>
          <div className="home-skills-panel">
            {skillGroups.map((group) => (
              <section className="home-skill-group" key={group.title}>
                <h3>{group.title}</h3>
                <div className="project-tags">
                  {group.skills.map((skill) => <span key={skill}>{skill}</span>)}
                </div>
              </section>
            ))}
          </div>
        </section>
      </div>

      <section id="about" className="home-section reveal" aria-labelledby="about-title">
        <header className="section-heading">
          <div>
            <p className="section-kicker">About me</p>
            <h2 id="about-title">Learning by Building</h2>
          </div>
        </header>
        <div className="about-home-grid">
          <article className="about-home-story">
            <h3>Applications, research, and teamwork.</h3>
            <p>
              I enjoy building mobile, frontend, and backend applications, learning new tools, and working on projects with friends. Alongside development, I have experience in research, QA, public speaking, and customer service. I hope to gain new experience working with a company.
            </p>
            <a className="section-link" href="/about">More About Me<span aria-hidden="true">→</span></a>
          </article>
          <div className="about-home-highlights" aria-label="Profile highlights">
            {highlights.map((highlight) => (
              <article key={highlight.value}>
                <strong>{highlight.value}</strong>
                <span>{highlight.label}</span>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="home-section reveal" aria-labelledby="contact-title">
        <div className="home-contact-card">
          <div>
            <p className="section-kicker">Contact</p>
            <h2 id="contact-title">Get in Touch</h2>
            <p>I&apos;m open to discussing application development, user research, QA, and project collaborations.</p>
          </div>
          <div className="home-contact-actions">
            <a className="home-cta-primary" href="mailto:olivermrtzz@gmail.com">Send Email</a>
            <a className="home-cta-secondary" href="https://github.com/olivermrtzz-hash" target="_blank" rel="noopener noreferrer">GitHub Profile</a>
            <a className="section-link" href="/contact">Open Contact Form<span aria-hidden="true">→</span></a>
          </div>
        </div>
      </section>

      <OceanWave />
    </>
  );
}
