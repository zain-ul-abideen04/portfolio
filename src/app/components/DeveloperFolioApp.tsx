"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";
import Image from "next/image";
import {
  ArrowRight,
  ArrowUp,
  Award,
  Briefcase,
  Check,
  Copy,
  Eye,
  ExternalLink,
  GraduationCap,
  Mail,
  Menu,
  Moon,
  Phone,
  Send,
  Sparkles,
  Sun,
  X,
  Zap,
} from "lucide-react";
import { portfolioData, type CertificationEntry, type ProjectEntry } from "@/data/portfolio";
import AmbientWebGL from "./AmbientWebGL";
import { GreetingIllustration } from "./DevIllustrations";
import HeroScene3D from "./HeroScene3D";
import SkillsSphere3D from "./SkillsSphere3D";
import { GithubIcon } from "./SocialIcons";
import TiltCard3D from "./TiltCard3D";

const NAV_LINKS = [
  { href: "#skills", id: "skills", label: "Skills" },
  { href: "#education", id: "education", label: "Education" },
  { href: "#experience", id: "experience", label: "Experience" },
  { href: "#certifications", id: "certifications", label: "Certifications" },
  { href: "#projects", id: "projects", label: "Projects" },
  { href: "#contact", id: "contact", label: "Contact" },
];

export default function DeveloperFolioApp() {
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [heroVisualMode, setHeroVisualMode] = useState<"portrait" | "3d">("portrait");
  const [activeNav, setActiveNav] = useState<string>("");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [projectFilter, setProjectFilter] = useState<string>("All");
  const [activeProject, setActiveProject] = useState<ProjectEntry | null>(null);
  const [activeCert, setActiveCert] = useState<CertificationEntry | null>(null);
  const [showTop, setShowTop] = useState(false);
  const [copiedField, setCopiedField] = useState<"email" | "phone" | null>(null);
  const [formStatus, setFormStatus] = useState("");

  useEffect(() => {
    if (theme === "light") {
      document.documentElement.setAttribute("data-theme", "light");
    } else {
      document.documentElement.removeAttribute("data-theme");
    }
  }, [theme]);

  useEffect(() => {
    const onScroll = () => {
      setShowTop(window.scrollY > 360);
      const offset = window.scrollY + 150;
      let current = "";
      for (const item of NAV_LINKS) {
        const el = document.getElementById(item.id);
        if (el && el.offsetTop <= offset) {
          current = item.id;
        }
      }
      setActiveNav(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const allSkillNames = useMemo(
    () => portfolioData.skillsSection.groups.flatMap((g) => g.items),
    []
  );

  const filteredProjects = useMemo(() => {
    if (projectFilter === "All") return portfolioData.projects;
    return portfolioData.projects.filter((p) => p.category === projectFilter);
  }, [projectFilter]);

  const handleCopy = async (field: "email" | "phone", value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 1800);
    } catch {
      setCopiedField(null);
    }
  };

  const handleContactSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const name = String(form.get("name") ?? "").trim();
    const email = String(form.get("email") ?? "").trim();
    const message = String(form.get("message") ?? "").trim();

    const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
    window.location.href = `mailto:${portfolioData.contactInfo.email}?subject=${subject}&body=${body}`;
    setFormStatus("Email client opened with your message.");
  };

  return (
    <>
      <AmbientWebGL theme={theme} />

      <header className="df-header">
        <div className="df-header-inner">
          <a href="#greeting" className="df-logo" aria-label={portfolioData.greeting.username}>
            <span className="df-logo-bracket">&lt;</span>
            <span className="df-logo-name">{portfolioData.greeting.username}</span>
            <span className="df-logo-bracket">/&gt;</span>
          </a>

          <nav className="df-nav" aria-label="Primary navigation">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={`df-nav-link ${activeNav === item.id ? "active" : ""}`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div style={{ display: "flex", alignItems: "center", gap: "0.65rem" }}>
            <button
              type="button"
              className="theme-switch-btn"
              onClick={() => setTheme((t) => (t === "dark" ? "light" : "dark"))}
              aria-label="Toggle color theme"
            >
              {theme === "dark" ? (
                <>
                  <Sun size={15} style={{ color: "var(--accent-warm)" }} />
                  <span>Light</span>
                </>
              ) : (
                <>
                  <Moon size={15} style={{ color: "var(--accent)" }} />
                  <span>Dark</span>
                </>
              )}
            </button>

            <button
              type="button"
              className="df-mobile-toggle"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
            >
              {mobileOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div
            style={{
              padding: "0.75rem 1.25rem 1.25rem",
              borderTop: "1px solid var(--border-subtle)",
              display: "grid",
              gap: "0.4rem",
            }}
          >
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={`df-nav-link ${activeNav === item.id ? "active" : ""}`}
                onClick={() => setMobileOpen(false)}
              >
                {item.label}
              </a>
            ))}
          </div>
        )}
      </header>

      <main>
        {/* 1. Greeting / About Hero */}
        <section id="greeting" className="df-container">
          <div className="greeting-grid">
            <div>
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.5rem",
                  padding: "0.34rem 0.9rem",
                  borderRadius: "9999px",
                  background: "var(--bg-pill)",
                  border: "1px solid var(--border-hover)",
                  fontFamily: "var(--font-mono), monospace",
                  fontSize: "0.76rem",
                  fontWeight: 600,
                  color: "var(--accent)",
                  marginBottom: "1.15rem",
                  whiteSpace: "nowrap",
                }}
              >
                <Sparkles size={13} />
                FULL STACK WEB DEVELOPER · SUPERIOR UNIVERSITY
              </div>

              <h1 className="greeting-title">
                Hi all, I&apos;m{" "}
                <span className="greeting-accent-name">{portfolioData.greeting.username}</span>{" "}
                <span className="wave-emoji" aria-hidden="true">
                  👋
                </span>
              </h1>
              <p className="greeting-sub">{portfolioData.greeting.subTitle}</p>

              <div className="social-circle-row" aria-label="Contact & GitHub links">
                <a
                  href={portfolioData.contactInfo.github}
                  target="_blank"
                  rel="noreferrer"
                  className="social-circle"
                  style={{ background: "#1b2836" }}
                  aria-label="GitHub"
                >
                  <GithubIcon size={19} />
                </a>
                <a
                  href={portfolioData.contactInfo.emailHref}
                  className="social-circle"
                  style={{ background: "#e07600" }}
                  aria-label="Email"
                >
                  <Mail size={19} />
                </a>
                <a
                  href={portfolioData.contactInfo.phoneHref}
                  className="social-circle"
                  style={{ background: "#175c78" }}
                  aria-label="Phone"
                >
                  <Phone size={19} />
                </a>
              </div>

              <div className="df-btn-row">
                <a href="#contact" className="df-btn-primary">
                  Contact Me
                </a>
                <a href="#projects" className="df-btn-outline">
                  See My Projects <ArrowRight size={16} />
                </a>
              </div>

              <div className="hero-kpi-grid">
                {portfolioData.heroKpis.map((kpi) => (
                  <div key={kpi.label} className="hero-kpi-card">
                    <div
                      style={{
                        fontFamily: "var(--font-mono), monospace",
                        fontSize: "0.68rem",
                        color: "var(--text-muted)",
                        textTransform: "uppercase",
                      }}
                    >
                      {kpi.label}
                    </div>
                    <div style={{ fontWeight: 700, fontSize: "0.88rem", color: "var(--accent)", marginTop: "0.15rem", whiteSpace: "nowrap" }}>
                      {kpi.value}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="hero-visual-stack">
              <div className="visual-toggle-pill" role="tablist" aria-label="Hero showcase mode">
                <button
                  type="button"
                  role="tab"
                  aria-selected={heroVisualMode === "portrait"}
                  className={`visual-toggle-btn ${heroVisualMode === "portrait" ? "active" : ""}`}
                  onClick={() => setHeroVisualMode("portrait")}
                >
                  Portrait Card
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={heroVisualMode === "3d"}
                  className={`visual-toggle-btn ${heroVisualMode === "3d" ? "active" : ""}`}
                  onClick={() => setHeroVisualMode("3d")}
                >
                  3D Stack Core
                </button>
              </div>

              {heroVisualMode === "portrait" ? (
                <TiltCard3D className="portrait-3d-card">
                  <div className="portrait-image-wrap">
                    <Image
                      src={portfolioData.greeting.avatarUrl}
                      alt={portfolioData.greeting.username}
                      fill
                      priority
                      sizes="(max-width: 960px) 90vw, 390px"
                      style={{ objectFit: "cover", objectPosition: "center top" }}
                    />
                  </div>
                  <div className="portrait-footer-bar">
                    <div>
                      <div style={{ fontWeight: 700, fontSize: "0.96rem", whiteSpace: "nowrap" }}>
                        {portfolioData.greeting.username}
                      </div>
                      <div
                        style={{
                          fontFamily: "var(--font-mono), monospace",
                          fontSize: "0.72rem",
                          color: "var(--accent)",
                          whiteSpace: "nowrap",
                        }}
                      >
                        {portfolioData.greeting.roleTitle}
                      </div>
                    </div>
                    <span className="hero-3d-badge">
                      <span className="live-dot" />
                      BSSE · Final Year
                    </span>
                  </div>
                </TiltCard3D>
              ) : (
                <HeroScene3D theme={theme} />
              )}
            </div>
          </div>
        </section>

        {/* 2. Skills ("What I do") with 3D Interactive Tech Sphere */}
        <section id="skills" className="df-container">
          <div className="two-col-split">
            <SkillsSphere3D skills={allSkillNames} theme={theme} />

            <div>
              <h2 className="df-section-title">{portfolioData.skillsSection.title}</h2>
              <p className="df-section-subtitle" style={{ marginBottom: "1.5rem" }}>
                {portfolioData.skillsSection.subTitle}
              </p>

              <div style={{ display: "grid", gap: "0.85rem", marginBottom: "1.5rem" }}>
                {portfolioData.skillsSection.groups.map((group) => (
                  <div key={group.category} className="skill-group-card">
                    <div
                      style={{
                        fontSize: "0.76rem",
                        fontWeight: 700,
                        textTransform: "uppercase",
                        letterSpacing: "0.08em",
                        color: "var(--text-muted)",
                        marginBottom: "0.55rem",
                      }}
                    >
                      {group.category}
                    </div>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
                      {group.items.map((skill) => (
                        <span key={skill} className="skill-pill">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              <div style={{ display: "grid", gap: "0.65rem" }}>
                {portfolioData.skillsSection.bulletPoints.map((point) => (
                  <div key={point} style={{ display: "flex", alignItems: "flex-start", gap: "0.6rem" }}>
                    <Zap size={17} style={{ color: "var(--accent-warm)", flexShrink: 0, marginTop: 4 }} />
                    <span style={{ color: "var(--text-secondary)" }}>{point}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 3. Engineering Blueprint */}
        <section id="overview" className="df-container">
          <div className="two-col-split">
            <div>
              <h2 className="df-section-title" style={{ marginBottom: "1rem" }}>
                Engineering Focus
              </h2>
              <p style={{ color: "var(--text-secondary)", fontSize: "1.04rem", lineHeight: 1.75, marginBottom: "1.5rem" }}>
                {portfolioData.greeting.subTitle}
              </p>
              <div style={{ display: "grid", gap: "0.75rem" }}>
                {portfolioData.skillsSection.groups.map((group) => (
                  <div
                    key={group.category}
                    style={{
                      display: "flex",
                      flexWrap: "wrap",
                      justifyContent: "space-between",
                      gap: "0.5rem",
                      padding: "0.78rem 1rem",
                      borderRadius: "10px",
                      background: "var(--bg-surface)",
                      border: "1px solid var(--border-subtle)",
                    }}
                  >
                    <strong style={{ fontSize: "0.92rem", whiteSpace: "nowrap" }}>{group.category}</strong>
                    <span style={{ color: "var(--accent)", fontFamily: "var(--font-mono), monospace", fontSize: "0.84rem" }}>
                      {group.items.join(" · ")}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <GreetingIllustration />
          </div>
        </section>

        {/* 4. Education (3D Tilt Cards) */}
        <section id="education" className="df-container">
          <h2 className="df-section-title" style={{ marginBottom: "2rem" }}>
            Education
          </h2>

          <div style={{ display: "grid", gap: "1.4rem" }}>
            {portfolioData.education.map((edu) => (
              <TiltCard3D key={edu.schoolName} className="edu-card">
                <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "1.35rem" }}>
                  <div
                    style={{
                      width: 68,
                      height: 68,
                      borderRadius: "16px",
                      background: "var(--accent-gradient)",
                      color: "#ffffff",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                    }}
                  >
                    <GraduationCap size={30} />
                  </div>

                  <div style={{ flex: 1, minWidth: 240 }}>
                    <h3 style={{ fontSize: "1.36rem", fontWeight: 700 }}>{edu.schoolName}</h3>
                    <div style={{ fontSize: "1.04rem", fontWeight: 600, color: "var(--accent)", marginTop: "0.2rem" }}>
                      {edu.subHeader}
                    </div>
                    <div
                      style={{
                        fontFamily: "var(--font-mono), monospace",
                        fontSize: "0.84rem",
                        color: "var(--accent-warm)",
                        marginTop: "0.3rem",
                      }}
                    >
                      {edu.duration}
                    </div>
                  </div>
                </div>
                <div className="edu-divider" />
              </TiltCard3D>
            ))}
          </div>
        </section>

        {/* 5. Professional Experience (3D Tilt Cards) */}
        <section id="experience" className="df-container">
          <h2 className="df-section-title" style={{ marginBottom: "2rem" }}>
            Professional Experience
          </h2>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
              gap: "1.75rem",
            }}
          >
            {portfolioData.experience.map((exp) => (
              <TiltCard3D key={`${exp.company}-${exp.duration}`} className="exp-card">
                <div className="exp-banner" style={{ background: exp.bannerColor }}>
                  {exp.company}
                </div>
                <div className="exp-avatar">
                  <Briefcase size={28} />
                </div>
                <div style={{ padding: "0 1.65rem 1.85rem", textAlign: "center" }}>
                  <h3 style={{ fontSize: "1.3rem", fontWeight: 700 }}>{exp.role}</h3>
                  <div
                    style={{
                      fontFamily: "var(--font-mono), monospace",
                      fontSize: "0.84rem",
                      color: "var(--accent-warm)",
                      marginTop: "0.28rem",
                      marginBottom: exp.summary ? "0.9rem" : "0.25rem",
                    }}
                  >
                    {exp.company} · {exp.duration}
                  </div>
                  {exp.summary && (
                    <p style={{ color: "var(--text-secondary)", fontSize: "0.95rem", lineHeight: 1.65 }}>
                      {exp.summary}
                    </p>
                  )}
                </div>
              </TiltCard3D>
            ))}
          </div>
        </section>

        {/* 6. Certifications & Awards */}
        <section id="certifications" className="df-container">
          <h2 className="df-section-title">Certifications &amp; Achievements</h2>
          <p className="df-section-subtitle">
            Verified competitions, bootcamps, and technical certifications.
          </p>

          <div className="df-certs-grid">
            {portfolioData.certifications.map((cert, idx) => (
              <TiltCard3D key={cert.id} className="df-cert-card">
                <button
                  type="button"
                  onClick={() => setActiveCert(cert)}
                  className="cert-thumb-wrap"
                  aria-label={`View full certificate: ${cert.title}`}
                  style={{ padding: "0.45rem", textAlign: "left" }}
                >
                  <Image
                    src={cert.imageUrl}
                    alt={cert.title}
                    fill
                    sizes="(max-width: 820px) 92vw, 420px"
                    className="cert-thumb-img"
                    style={{ objectFit: "contain", padding: "6px" }}
                  />
                  <span className="cert-thumb-overlay">
                    <Eye size={15} style={{ color: "var(--accent)" }} />
                    Zoom Full Certificate
                  </span>
                </button>

                <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", gap: "0.55rem" }}>
                  <div
                    style={{
                      display: "flex",
                      flexWrap: "wrap",
                      justifyContent: "space-between",
                      alignItems: "center",
                      gap: "0.6rem",
                    }}
                  >
                    <div style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem" }}>
                      <span
                        style={{
                          fontFamily: "var(--font-mono), monospace",
                          fontSize: "0.74rem",
                          color: "var(--accent)",
                          fontWeight: 700,
                        }}
                      >
                        {`0${idx + 1}`}
                      </span>
                      <span className="project-badge" style={{ whiteSpace: "nowrap" }}>
                        {cert.badge}
                      </span>
                    </div>
                    <span
                      style={{
                        fontFamily: "var(--font-mono), monospace",
                        fontSize: "0.78rem",
                        color: "var(--accent-warm)",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {cert.date}
                    </span>
                  </div>

                  <h3 style={{ fontSize: "1.32rem", fontWeight: 700, lineHeight: 1.3 }}>
                    {cert.title}
                  </h3>
                  <p style={{ fontSize: "0.94rem", color: "var(--accent)", fontWeight: 600 }}>
                    {cert.issuer}
                  </p>
                  {cert.summary && (
                    <p style={{ fontSize: "0.95rem", color: "var(--text-secondary)", lineHeight: 1.65 }}>
                      {cert.summary}
                    </p>
                  )}

                  <div
                    style={{
                      marginTop: "0.4rem",
                      paddingTop: "0.85rem",
                      borderTop: "1px solid var(--border-subtle)",
                      display: "flex",
                      flexWrap: "wrap",
                      justifyContent: "space-between",
                      alignItems: "center",
                      gap: "0.75rem",
                    }}
                  >
                    <button
                      type="button"
                      onClick={() => setActiveCert(cert)}
                      style={{
                        background: "transparent",
                        border: "none",
                        color: "var(--accent)",
                        fontWeight: 700,
                        fontSize: "0.88rem",
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "0.4rem",
                        padding: 0,
                        whiteSpace: "nowrap",
                      }}
                    >
                      <Award size={16} />
                      View Full Certificate <ArrowRight size={15} />
                    </button>
                    {cert.credentialId && (
                      <span
                        style={{
                          fontFamily: "var(--font-mono), monospace",
                          fontSize: "0.74rem",
                          color: "var(--text-muted)",
                          whiteSpace: "nowrap",
                        }}
                      >
                        Credential ID: {cert.credentialId}
                      </span>
                    )}
                  </div>
                </div>
              </TiltCard3D>
            ))}
          </div>
        </section>

        {/* 7. Projects (3D Tilt Cards + Live Links + Modal) */}
        <section id="projects" className="df-container">
          <h2 className="df-section-title">Projects</h2>
          <p className="df-section-subtitle">
            Client deployments, full-stack web apps, academic builds, and Python/C++ tools.
          </p>

          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.6rem", marginBottom: "2rem" }}>
            {["All", "Full-Stack", "Web App", "Platform & Mobile", "Python & C++"].map((cat) => {
              const active = projectFilter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setProjectFilter(cat)}
                  style={{
                    padding: "0.45rem 1rem",
                    borderRadius: "9999px",
                    border: active ? "1px solid var(--accent)" : "1px solid var(--border-subtle)",
                    background: active ? "var(--accent-strong)" : "var(--bg-surface)",
                    color: active ? "#ffffff" : "var(--text-secondary)",
                    fontWeight: 600,
                    fontSize: "0.86rem",
                    whiteSpace: "nowrap",
                  }}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <div className="df-projects-grid">
            {filteredProjects.map((project, idx) => (
              <TiltCard3D key={project.id} className="df-project-card">
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    gap: "0.75rem",
                    marginBottom: "0.9rem",
                  }}
                >
                  <span
                    style={{
                      fontFamily: "var(--font-mono), monospace",
                      fontSize: "0.76rem",
                      color: "var(--accent)",
                      fontWeight: 700,
                      whiteSpace: "nowrap",
                    }}
                  >
                    {`0${idx + 1} · ${project.category}`}
                  </span>
                  {project.badge && (
                    <span className="project-badge" style={{ whiteSpace: "nowrap" }}>
                      {project.badge}
                    </span>
                  )}
                </div>

                <h3 style={{ fontSize: "1.3rem", fontWeight: 700, marginBottom: "0.65rem" }}>
                  {project.title}
                </h3>
                <p style={{ color: "var(--text-secondary)", fontSize: "0.95rem", flex: 1, marginBottom: "1.2rem" }}>
                  {project.description}
                </p>

                <div style={{ display: "flex", flexWrap: "wrap", gap: "0.45rem", marginBottom: "1.25rem" }}>
                  {project.techStack.map((tech) => (
                    <span key={tech} className="skill-pill" style={{ fontSize: "0.74rem" }}>
                      {tech}
                    </span>
                  ))}
                </div>

                <div
                  style={{
                    paddingTop: "0.95rem",
                    borderTop: "1px solid var(--border-subtle)",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    gap: "0.75rem",
                    flexWrap: "wrap",
                  }}
                >
                  <button
                    type="button"
                    onClick={() => setActiveProject(project)}
                    style={{
                      background: "transparent",
                      border: "none",
                      color: "var(--accent)",
                      fontWeight: 700,
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "0.4rem",
                      padding: 0,
                      whiteSpace: "nowrap",
                    }}
                  >
                    View Project Details <ArrowRight size={15} />
                  </button>

                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      style={{
                        fontFamily: "var(--font-mono), monospace",
                        fontSize: "0.78rem",
                        color: "var(--text-primary)",
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "0.35rem",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {project.liveLabel ?? "Live Site"} <ExternalLink size={13} style={{ color: "var(--accent)" }} />
                    </a>
                  )}
                </div>
              </TiltCard3D>
            ))}
          </div>
        </section>

        {/* 8. Contact */}
        <section id="contact" className="df-container">
          <div className="contact-grid">
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: "1.1rem", marginBottom: "1rem" }}>
                <div
                  style={{
                    position: "relative",
                    width: 74,
                    height: 74,
                    borderRadius: "9999px",
                    overflow: "hidden",
                    border: "3px solid var(--accent)",
                    boxShadow: "0 0 22px rgba(255, 149, 0, 0.35)",
                    flexShrink: 0,
                  }}
                >
                  <Image
                    src={portfolioData.greeting.avatarUrl}
                    alt={portfolioData.greeting.username}
                    fill
                    sizes="74px"
                    style={{ objectFit: "cover", objectPosition: "center top" }}
                  />
                </div>
                <div>
                  <h2 className="df-section-title" style={{ marginBottom: "0.2rem" }}>
                    {portfolioData.contact.title}
                  </h2>
                  <span style={{ fontFamily: "var(--font-mono), monospace", fontSize: "0.8rem", color: "var(--accent)" }}>
                    {portfolioData.greeting.username} · {portfolioData.greeting.roleTitle}
                  </span>
                </div>
              </div>

              <p className="df-section-subtitle" style={{ marginBottom: "1.4rem" }}>
                {portfolioData.contact.subtitle}
              </p>

              <div style={{ display: "grid", gap: "0.8rem", marginBottom: "1.5rem" }}>
                <div style={{ display: "inline-flex", alignItems: "center", gap: "0.65rem", flexWrap: "wrap" }}>
                  <Mail size={17} style={{ color: "var(--accent)", flexShrink: 0 }} />
                  <a href={portfolioData.contactInfo.emailHref} style={{ fontWeight: 600, whiteSpace: "nowrap" }}>
                    {portfolioData.contactInfo.email}
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopy("email", portfolioData.contactInfo.email)}
                    aria-label="Copy email address"
                    style={{
                      background: "var(--bg-surface)",
                      border: "1px solid var(--border-subtle)",
                      borderRadius: "6px",
                      padding: "0.28rem 0.48rem",
                      color: "var(--text-secondary)",
                      display: "inline-flex",
                      alignItems: "center",
                    }}
                  >
                    {copiedField === "email" ? <Check size={14} style={{ color: "var(--accent)" }} /> : <Copy size={14} />}
                  </button>
                </div>

                <div style={{ display: "inline-flex", alignItems: "center", gap: "0.65rem", flexWrap: "wrap" }}>
                  <Phone size={17} style={{ color: "var(--accent)", flexShrink: 0 }} />
                  <a href={portfolioData.contactInfo.phoneHref} style={{ fontWeight: 600, whiteSpace: "nowrap" }}>
                    {portfolioData.contactInfo.phone}
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopy("phone", portfolioData.contactInfo.phone)}
                    aria-label="Copy phone number"
                    style={{
                      background: "var(--bg-surface)",
                      border: "1px solid var(--border-subtle)",
                      borderRadius: "6px",
                      padding: "0.28rem 0.48rem",
                      color: "var(--text-secondary)",
                      display: "inline-flex",
                      alignItems: "center",
                    }}
                  >
                    {copiedField === "phone" ? <Check size={14} style={{ color: "var(--accent)" }} /> : <Copy size={14} />}
                  </button>
                </div>

                <div style={{ display: "inline-flex", alignItems: "center", gap: "0.65rem" }}>
                  <GithubIcon size={17} />
                  <a
                    href={portfolioData.contactInfo.github}
                    target="_blank"
                    rel="noreferrer"
                    style={{ fontWeight: 600, color: "var(--accent)", whiteSpace: "nowrap" }}
                  >
                    {portfolioData.contactInfo.githubLabel}
                  </a>
                </div>
              </div>
            </div>

            <form
              onSubmit={handleContactSubmit}
              style={{
                background: "var(--bg-surface)",
                border: "1px solid var(--border-subtle)",
                borderRadius: "16px",
                padding: "1.75rem",
                boxShadow: "var(--shadow-card)",
                display: "grid",
                gap: "1rem",
              }}
            >
              <h3 style={{ fontSize: "1.2rem", fontWeight: 700 }}>Send a Message</h3>
              <div>
                <label htmlFor="df-name" style={{ display: "block", fontSize: "0.86rem", marginBottom: "0.35rem", color: "var(--text-secondary)" }}>
                  Your Name
                </label>
                <input id="df-name" name="name" required placeholder="Your name" className="df-input" />
              </div>
              <div>
                <label htmlFor="df-email" style={{ display: "block", fontSize: "0.86rem", marginBottom: "0.35rem", color: "var(--text-secondary)" }}>
                  Email Address
                </label>
                <input id="df-email" name="email" type="email" required placeholder="you@example.com" className="df-input" />
              </div>
              <div>
                <label htmlFor="df-msg" style={{ display: "block", fontSize: "0.86rem", marginBottom: "0.35rem", color: "var(--text-secondary)" }}>
                  Message
                </label>
                <textarea id="df-msg" name="message" rows={4} required placeholder="Write your message..." className="df-input" />
              </div>
              <button type="submit" className="df-btn-primary" style={{ justifyContent: "center" }}>
                <Send size={15} />
                Send Message
              </button>
              {formStatus && (
                <p style={{ fontSize: "0.85rem", color: "var(--accent)" }} aria-live="polite">
                  {formStatus}
                </p>
              )}
            </form>
          </div>
        </section>
      </main>

      <footer
        style={{
          borderTop: "1px solid var(--border-subtle)",
          padding: "2rem 1.5rem",
          textAlign: "center",
          color: "var(--text-secondary)",
          fontSize: "0.92rem",
        }}
      >
        <p>{portfolioData.greeting.username} · {portfolioData.greeting.roleTitle} · Superior University, Lahore</p>
      </footer>

      {showTop && (
        <button
          type="button"
          className="top-button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Scroll to top"
        >
          <ArrowUp size={20} />
        </button>
      )}

      {activeProject && (
        <div
          className="modal-backdrop"
          onClick={() => setActiveProject(null)}
          role="dialog"
          aria-modal="true"
          aria-label={activeProject.title}
        >
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1rem" }}>
              {activeProject.badge ? (
                <span className="project-badge">{activeProject.badge}</span>
              ) : (
                <span style={{ fontFamily: "var(--font-mono), monospace", fontSize: "0.78rem", color: "var(--accent)" }}>
                  {activeProject.category}
                </span>
              )}
              <button
                type="button"
                onClick={() => setActiveProject(null)}
                aria-label="Close project details"
                style={{
                  background: "var(--bg-page)",
                  border: "1px solid var(--border-subtle)",
                  borderRadius: "8px",
                  width: 34,
                  height: 34,
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "var(--text-primary)",
                }}
              >
                <X size={16} />
              </button>
            </div>

            <h3 style={{ fontSize: "1.55rem", fontWeight: 800, marginBottom: "0.65rem" }}>
              {activeProject.title}
            </h3>
            <p style={{ color: "var(--text-secondary)", marginBottom: "1.25rem" }}>
              {activeProject.description}
            </p>

            <h4 style={{ fontSize: "0.95rem", fontWeight: 700, marginBottom: "0.6rem" }}>
              Technologies &amp; Features
            </h4>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.45rem", marginBottom: activeProject.liveUrl ? "1.35rem" : 0 }}>
              {activeProject.techStack.map((tech) => (
                <span key={tech} className="skill-pill">
                  {tech}
                </span>
              ))}
            </div>

            {activeProject.liveUrl && (
              <a
                href={activeProject.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="df-btn-primary"
              >
                Visit {activeProject.liveLabel ?? "Live Site"} <ExternalLink size={15} />
              </a>
            )}
          </div>
        </div>
      )}

      {activeCert && (
        <div
          className="modal-backdrop"
          onClick={() => setActiveCert(null)}
          role="dialog"
          aria-modal="true"
          aria-label={activeCert.title}
        >
          <div className="modal-card" style={{ maxWidth: 820 }} onClick={(e) => e.stopPropagation()}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1rem", gap: "0.75rem" }}>
              <span className="project-badge">{activeCert.badge}</span>
              <button
                type="button"
                onClick={() => setActiveCert(null)}
                aria-label="Close certificate viewer"
                style={{
                  background: "var(--bg-page)",
                  border: "1px solid var(--border-subtle)",
                  borderRadius: "8px",
                  width: 34,
                  height: 34,
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "var(--text-primary)",
                }}
              >
                <X size={16} />
              </button>
            </div>

            <div
              style={{
                position: "relative",
                width: "100%",
                aspectRatio: "16 / 11",
                borderRadius: "12px",
                overflow: "hidden",
                border: "1px solid var(--border-subtle)",
                background: "#050a0f",
                marginBottom: "1.15rem",
              }}
            >
              <Image
                src={activeCert.imageUrl}
                alt={activeCert.title}
                fill
                sizes="(max-width: 860px) 92vw, 780px"
                style={{ objectFit: "contain" }}
              />
            </div>

            <h3 style={{ fontSize: "1.35rem", fontWeight: 800, marginBottom: "0.3rem" }}>
              {activeCert.title}
            </h3>
            <p style={{ fontSize: "0.92rem", color: "var(--accent)", fontWeight: 600, marginBottom: "0.35rem" }}>
              {activeCert.issuer} · {activeCert.date}
              {activeCert.credentialId ? ` · Credential ID: ${activeCert.credentialId}` : ""}
            </p>
            {activeCert.summary && (
              <p style={{ color: "var(--text-secondary)", fontSize: "0.92rem" }}>
                {activeCert.summary}
              </p>
            )}
          </div>
        </div>
      )}
    </>
  );
}
