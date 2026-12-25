import { useEffect, useMemo, useState } from "react";
import type { FormEvent } from "react";
import {
  ArrowDown,
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  Award,
  BookOpen,
  Check,
  ChevronDown,
  Copy,
  Download,
  ExternalLink,
  GraduationCap,
  Mail,
  MapPin,
  Menu,
  Minus,
  Plus,
  Search,
  Send,
  Share2,
  X,
} from "lucide-react";
import {
  ARTICLES,
  EDUCATION,
  LINKS,
  MILESTONES,
  NAV_ITEMS,
  PROJECTS,
  RECOGNITIONS,
  STATS,
} from "./data";
import type { ProjectCategory } from "./data";
import portraitImg from "./assets/pranav-portrait.jpg";
import { DownloadModal } from "./components/DownloadModal";
import { SHOW_GITHUB_DOWNLOADS } from "./downloads";

const PROJECT_FILTERS: Array<"All" | ProjectCategory> = [
  "All",
  "Governance",
  "AI & society",
  "Ecosystems",
];
const ARTICLE_FILTERS = ["All", "Technology", "Governance", "Research", "Society"];

function SectionHeading({
  number,
  eyebrow,
  title,
  id,
  light = false,
}: {
  number: string;
  eyebrow: string;
  title: string;
  id?: string;
  light?: boolean;
}) {
  return (
    <div className={`section-heading ${light ? "section-heading--light" : ""}`} data-reveal>
      <div className="section-heading__meta">
        <span>{number}</span>
        <span>{eyebrow}</span>
      </div>
      <h2 id={id}>{title}</h2>
    </div>
  );
}

async function copyToClipboard(text: string) {
  if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(text);
    return;
  }
  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";
  document.body.appendChild(textarea);
  textarea.focus();
  textarea.select();
  document.execCommand("copy");
  document.body.removeChild(textarea);
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [downloadOpen, setDownloadOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [projectFilter, setProjectFilter] = useState<(typeof PROJECT_FILTERS)[number]>("All");
  const [openProject, setOpenProject] = useState<string | null>(null);
  const [articleFilter, setArticleFilter] = useState("All");
  const [articleQuery, setArticleQuery] = useState("");
  const [showFullJourney, setShowFullJourney] = useState(false);
  const [copied, setCopied] = useState(false);
  const [shareLabel, setShareLabel] = useState("Share profile");
  const [formStatus, setFormStatus] = useState("");
  const [form, setForm] = useState({
    name: "",
    email: "",
    topic: "Policy & advisory",
    message: "",
  });

  const filteredProjects = useMemo(
    () =>
      projectFilter === "All"
        ? PROJECTS
        : PROJECTS.filter((project) => project.category === projectFilter),
    [projectFilter],
  );

  const filteredArticles = useMemo(() => {
    const query = articleQuery.trim().toLowerCase();
    return ARTICLES.filter((article) => {
      const matchesCategory = articleFilter === "All" || article.category === articleFilter;
      const matchesQuery =
        !query ||
        `${article.title} ${article.source} ${article.excerpt} ${article.category}`
          .toLowerCase()
          .includes(query);
      return matchesCategory && matchesQuery;
    });
  }, [articleFilter, articleQuery]);

  useEffect(() => {
    const handleScroll = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0);
      setShowBackToTop(window.scrollY > 700);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  useEffect(() => {
    const sections = ["home", "about", "work", "journey", "writing", "contact"]
      .map((id) => document.getElementById(id))
      .filter(Boolean) as HTMLElement[];
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) setActiveSection(visible[0].target.id);
      },
      { rootMargin: "-18% 0px -62% 0px", threshold: [0, 0.1, 0.3] },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const elements = document.querySelectorAll<HTMLElement>("[data-reveal]");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 },
    );
    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  const handleCopyEmail = async () => {
    await copyToClipboard(LINKS.email);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2200);
  };

  const handleShare = async () => {
    const shareData = {
      title: "Pranav Dwivedi — Public Policy & Author",
      text: "Public policy, technology governance and inclusive innovation in India.",
      url: window.location.href,
    };
    try {
      if (navigator.share) {
        await navigator.share(shareData);
        setShareLabel("Shared");
      } else {
        await copyToClipboard(window.location.href);
        setShareLabel("Link copied");
      }
    } catch (error) {
      if ((error as Error).name !== "AbortError") {
        await copyToClipboard(window.location.href);
        setShareLabel("Link copied");
      }
    }
    window.setTimeout(() => setShareLabel("Share profile"), 2400);
  };

  const downloadVCard = () => {
    const vcard = [
      "BEGIN:VCARD",
      "VERSION:3.0",
      "N:Dwivedi;Pranav;;;",
      "FN:Pranav Dwivedi",
      "TITLE:Public Policy Professional & Author",
      "EMAIL;TYPE=INTERNET:pranav.rayons@gmail.com",
      "URL:https://about.me/pranavdwivedi",
      "URL:https://www.linkedin.com/pub/pranav-dwivedi/70/921/735",
      "ADR;TYPE=WORK:;;;New Delhi;;;India",
      "NOTE:Public policy, technology governance, startup ecosystems and responsible AI.",
      "END:VCARD",
    ].join("\r\n");
    const blob = new Blob([vcard], { type: "text/vcard;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "pranav-dwivedi.vcf";
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    URL.revokeObjectURL(url);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const subject = `${form.topic} — enquiry from ${form.name}`;
    const body = `Hello Pranav,\n\n${form.message}\n\nRegards,\n${form.name}\n${form.email}`;
    setFormStatus("Your email app should now be open with this message ready to send.");
    window.location.href = `mailto:${LINKS.email}?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(body)}`;
  };

  return (
    <div className="site-shell">
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <div className="scroll-progress" aria-hidden="true">
        <span style={{ transform: `scaleX(${scrollProgress / 100})` }} />
      </div>

      <header className="site-header">
        <div className="container header-inner">
          <a className="brand" href="#home" aria-label="Pranav Dwivedi, home" onClick={closeMenu}>
            <span className="brand__mark">PD</span>
            <span className="brand__name">
              Pranav <strong>Dwivedi</strong>
            </span>
          </a>
          <nav className="desktop-nav" aria-label="Main navigation">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={activeSection === item.href.slice(1) ? "active" : ""}
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="header-actions">
            {SHOW_GITHUB_DOWNLOADS && (
              <button
                type="button"
                className="download-files-btn"
                onClick={() => setDownloadOpen(true)}
              >
                <Download size={15} strokeWidth={1.9} />
                <span>Download files</span>
              </button>
            )}
            <a className="header-cta" href="#contact">
              Start a conversation <ArrowUpRight size={16} strokeWidth={1.8} />
            </a>
          </div>
          <button
            type="button"
            className="menu-toggle"
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={23} /> : <Menu size={23} />}
          </button>
        </div>
        <div
          id="mobile-navigation"
          className={`mobile-nav ${menuOpen ? "mobile-nav--open" : ""}`}
          aria-hidden={!menuOpen}
        >
          <nav className="container" aria-label="Mobile navigation">
            {[{ label: "Home", href: "#home" }, ...NAV_ITEMS, { label: "Contact", href: "#contact" }].map(
              (item, index) => (
                <a key={item.href} href={item.href} onClick={closeMenu} tabIndex={menuOpen ? 0 : -1}>
                  <span>0{index + 1}</span>
                  {item.label}
                  <ArrowRight size={22} />
                </a>
              ),
            )}
            {SHOW_GITHUB_DOWNLOADS && (
              <button
                type="button"
                className="mobile-download-btn"
                onClick={() => {
                  closeMenu();
                  setDownloadOpen(true);
                }}
              >
                <Download size={17} /> Download website files for GitHub
              </button>
            )}
            <div className="mobile-nav__foot">
              <span>New Delhi, India</span>
              <a href={LINKS.linkedin} target="_blank" rel="noreferrer" tabIndex={menuOpen ? 0 : -1}>
                LinkedIn <ArrowUpRight size={15} />
              </a>
            </div>
          </nav>
        </div>
      </header>

      <main id="main-content">
        <section className="hero" id="home" aria-labelledby="hero-title">
          <div className="hero__grid container">
            <div className="hero__content">
              <div className="eyebrow hero__eyebrow">
                <span className="status-dot" />
                Public policy professional & author
              </div>
              <h1 id="hero-title">
                Technology,
                <br />
                made to work in a
                <br />
                <em>citizen’s hand.</em>
              </h1>
              <p className="hero__intro">
                I’m <strong>Pranav Dwivedi.</strong> I work on the distance between technology that
                works on a server and technology that works in a citizen’s hand.
              </p>
              <div className="hero__actions">
                <a className="button button--dark" href="#work">
                  Explore my work <ArrowDown size={17} />
                </a>
                <a className="text-link" href="#contact">
                  Let’s talk <ArrowUpRight size={17} />
                </a>
              </div>
              <div className="hero__disciplines" aria-label="Areas of work">
                <span>Governance</span>
                <span>Deep tech</span>
                <span>Responsible AI</span>
              </div>
            </div>

            <div className="hero__visual">
              <div className="portrait-orbit" aria-hidden="true">
                <span className="orbit-line orbit-line--one" />
                <span className="orbit-line orbit-line--two" />
              </div>
              <figure className="portrait-wrap">
                <div className="portrait-frame">
                  <img
                    src={portraitImg}
                    alt="Pranav Dwivedi, public policy professional and author"
                    width="500"
                    height="500"
                    fetchPriority="high"
                  />
                </div>
                <figcaption>
                  <span>New Delhi, India</span>
                  <span>28.6139° N · 77.2090° E</span>
                </figcaption>
              </figure>
              <div className="hero__note">
                <BookOpen size={20} strokeWidth={1.6} />
                <span>
                  Currently writing
                  <strong>From Startup India to Deep-Tech India</strong>
                </span>
              </div>
            </div>
          </div>
          <div className="container hero__bottom">
            <a href="#about" className="scroll-cue">
              <span>Scroll to discover</span>
              <ArrowDown size={16} />
            </a>
            <span className="hero__edition">Independent perspectives · Views personal</span>
          </div>
        </section>

        <section className="impact-strip" aria-label="Impact in numbers">
          <div className="container impact-grid">
            {STATS.map((stat) => (
              <div className="impact-stat" key={stat.label}>
                <div className="impact-stat__value">
                  {stat.value}
                  <sup>{stat.suffix}</sup>
                </div>
                <p>{stat.label}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="section about-section" id="about" aria-labelledby="about-title">
          <div className="container">
            <SectionHeading id="about-title" number="01" eyebrow="About" title="Policy is only real when it reaches someone." />
            <div className="about-grid">
              <aside className="about-aside" data-reveal>
                <div className="about-aside__item">
                  <MapPin size={18} strokeWidth={1.7} />
                  <span>
                    Based in
                    <strong>New Delhi, India</strong>
                  </span>
                </div>
                <div className="about-aside__item">
                  <GraduationCap size={19} strokeWidth={1.7} />
                  <span>
                    Education
                    <strong>IIM Lucknow · NMIMS Mumbai</strong>
                  </span>
                </div>
                <a className="text-link text-link--small" href={LINKS.about} target="_blank" rel="noreferrer">
                  Original about.me profile <ArrowUpRight size={15} />
                </a>
              </aside>
              <div className="about-copy" data-reveal>
                <p className="about-copy__lead">
                  For over a decade, I’ve worked across political strategy, government reform and
                  India’s startup ecosystem—from policy notes inside government offices to ration
                  shops, police stations and Tier 2/3 startup hubs where implementation either works
                  or fails.
                </p>
                <div className="about-copy__columns">
                  <p>
                    From 2017 to 2020 I was part of the team that digitised Uttar Pradesh’s public
                    distribution system: Aadhaar seeding, point-of-sale machines in about 80,000
                    fair-price shops, GPS tracking of grain and ration-card portability. I have since
                    worked on startup and electronics policy for UP’s StartinUP and Rajasthan’s
                    iStart, on open research at Taylor & Francis, and, since 2025, supporting MeitY
                    on startup, deep-tech and GCC policy.
                  </p>
                  <p>
                    In 2024 I designed and led a programme in Shrawasti that trained about 1,600
                    police, officials, journalists and citizens to recognise deepfakes. I am Convener
                    of Yashoda AI, an AI-literacy drive for women with the National Commission for
                    Women, a Fellow of the Tech Diplomacy Global Institute (2027–28) and a 2025
                    Internet Society Mid Career Fellow.
                  </p>
                </div>
                <blockquote>
                  I write about first buyers, patient capital and who keeps the value when Indian deep
                  tech works.
                </blockquote>
              </div>
            </div>
            <div className="principles" data-reveal>
              <div>
                <span>01</span>
                <h3>Implementation first</h3>
                <p>Policy measured at the ration shop, police station and founder’s desk.</p>
              </div>
              <div>
                <span>02</span>
                <h3>Technology with agency</h3>
                <p>Systems that widen access, understanding and public trust.</p>
              </div>
              <div>
                <span>03</span>
                <h3>Innovation beyond metros</h3>
                <p>Patient institutions and capital for founders everywhere in India.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="section work-section" id="work" aria-labelledby="work-title">
          <div className="container">
            <div className="work-header">
              <SectionHeading
                id="work-title"
                number="02"
                eyebrow="Selected work"
                title="Systems built for the last mile."
                light
              />
              <p data-reveal>
                Public infrastructure, responsible AI and startup ecosystems—work shaped by the
                realities of implementation.
              </p>
            </div>
            <div className="filter-bar filter-bar--dark" aria-label="Filter projects" data-reveal>
              {PROJECT_FILTERS.map((filter) => (
                <button
                  key={filter}
                  type="button"
                  className={projectFilter === filter ? "active" : ""}
                  aria-pressed={projectFilter === filter}
                  onClick={() => {
                    setProjectFilter(filter);
                    setOpenProject(null);
                  }}
                >
                  {filter}
                  <span>
                    {filter === "All"
                      ? PROJECTS.length
                      : PROJECTS.filter((project) => project.category === filter).length}
                  </span>
                </button>
              ))}
            </div>
            <div className="project-list">
              {filteredProjects.map((project) => {
                const isOpen = openProject === project.id;
                return (
                  <article className={`project ${isOpen ? "project--open" : ""}`} key={project.id}>
                    <button
                      type="button"
                      className="project__summary"
                      aria-expanded={isOpen}
                      aria-controls={`project-${project.id}`}
                      onClick={() => setOpenProject(isOpen ? null : project.id)}
                    >
                      <span className="project__number">{project.number}</span>
                      <span className="project__title-wrap">
                        <span className="project__org">{project.organisation}</span>
                        <strong>{project.title}</strong>
                        <span className="project__description">{project.summary}</span>
                      </span>
                      <span className="project__year">{project.year}</span>
                      <span className="project__toggle" aria-hidden="true">
                        {isOpen ? <Minus size={20} /> : <Plus size={20} />}
                      </span>
                    </button>
                    <div
                      className="project__details"
                      id={`project-${project.id}`}
                      hidden={!isOpen}
                    >
                      <div className="project__details-spacer" />
                      <div className="project__detail-copy">
                        <p>{project.detail}</p>
                        <div className="tag-list">
                          {project.tags.map((tag) => (
                            <span key={tag}>{tag}</span>
                          ))}
                        </div>
                        {project.link && (
                          <a href={project.link} target="_blank" rel="noreferrer" className="project__link">
                            {project.linkLabel} <ArrowUpRight size={16} />
                          </a>
                        )}
                      </div>
                      <div className="project__outcome">
                        <strong>{project.outcome}</strong>
                        <span>{project.outcomeLabel}</span>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section className="section journey-section" id="journey" aria-labelledby="journey-title">
          <div className="container">
            <div className="journey-layout">
              <div className="journey-intro">
                <SectionHeading id="journey-title" number="03" eyebrow="The journey" title="Across government, research and enterprise." />
                <p data-reveal>
                  A career spent moving between policy rooms and the places where public systems are
                  actually used.
                </p>
                <a
                  className="button button--outline"
                  href={LINKS.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  data-reveal
                >
                  <ExternalLink size={17} /> Full LinkedIn profile <ArrowUpRight size={16} />
                </a>
              </div>
              <div className="timeline" data-reveal>
                {(showFullJourney ? MILESTONES : MILESTONES.slice(0, 5)).map((milestone) => (
                  <article className="timeline-item" key={`${milestone.period}-${milestone.title}`}>
                    <div className="timeline-item__rail">
                      <span className={milestone.current ? "current" : ""} />
                    </div>
                    <div className="timeline-item__content">
                      <div className="timeline-item__period">
                        {milestone.period}
                        {milestone.current && <span>Current / upcoming</span>}
                      </div>
                      <h3>{milestone.title}</h3>
                      <h4>{milestone.organisation}</h4>
                      <p>{milestone.description}</p>
                    </div>
                  </article>
                ))}
                <button
                  type="button"
                  className="timeline-more"
                  onClick={() => setShowFullJourney((show) => !show)}
                  aria-expanded={showFullJourney}
                >
                  {showFullJourney ? "Show recent roles" : "View earlier journey"}
                  <ChevronDown size={18} className={showFullJourney ? "rotated" : ""} />
                </button>
              </div>
            </div>

            <div className="credentials-grid">
              <div className="credential-column" data-reveal>
                <div className="credential-column__heading">
                  <Award size={21} strokeWidth={1.6} />
                  <h3>Fellowships & recognition</h3>
                </div>
                <div className="credential-list">
                  {RECOGNITIONS.map((item) => {
                    const content = (
                      <>
                        <span>{item.period}</span>
                        <div>
                          <strong>{item.title}</strong>
                          <p>{item.organisation}</p>
                        </div>
                        {item.link && <ArrowUpRight size={16} />}
                      </>
                    );
                    return item.link ? (
                      <a href={item.link} target="_blank" rel="noreferrer" key={item.title}>
                        {content}
                      </a>
                    ) : (
                      <div key={item.title}>{content}</div>
                    );
                  })}
                </div>
              </div>
              <div className="credential-column" data-reveal>
                <div className="credential-column__heading">
                  <GraduationCap size={22} strokeWidth={1.6} />
                  <h3>Education</h3>
                </div>
                <div className="education-list">
                  {EDUCATION.map((item) => (
                    <div key={item.school}>
                      <strong>{item.school}</strong>
                      <p>{item.credential}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section writing-section" id="writing" aria-labelledby="writing-title">
          <div className="container">
            <div className="writing-header">
              <SectionHeading id="writing-title" number="04" eyebrow="Writing & research" title="Questions for India’s next decade." />
              <p data-reveal>
                Essays and research on public infrastructure, open knowledge, responsible technology
                and the institutions innovation needs.
              </p>
            </div>
            <div className="writing-tools" data-reveal>
              <div className="filter-bar" aria-label="Filter writing by topic">
                {ARTICLE_FILTERS.map((filter) => (
                  <button
                    type="button"
                    key={filter}
                    className={articleFilter === filter ? "active" : ""}
                    aria-pressed={articleFilter === filter}
                    onClick={() => setArticleFilter(filter)}
                  >
                    {filter}
                  </button>
                ))}
              </div>
              <label className="article-search">
                <Search size={17} aria-hidden="true" />
                <span className="sr-only">Search writing</span>
                <input
                  type="search"
                  placeholder="Search writing"
                  value={articleQuery}
                  onChange={(event) => setArticleQuery(event.target.value)}
                />
                {articleQuery && (
                  <button type="button" onClick={() => setArticleQuery("")} aria-label="Clear search">
                    <X size={15} />
                  </button>
                )}
              </label>
            </div>
            <div className="writing-count" aria-live="polite">
              {filteredArticles.length} {filteredArticles.length === 1 ? "piece" : "pieces"}
              {articleFilter !== "All" && ` in ${articleFilter}`}
            </div>
            {filteredArticles.length > 0 ? (
              <div className="articles-grid">
                {filteredArticles.map((article, index) => (
                  <a
                    className={`article-card ${
                      article.featured && index === 0 && articleFilter === "All" && !articleQuery
                        ? "article-card--featured"
                        : ""
                    }`}
                    href={article.url}
                    target="_blank"
                    rel="noreferrer"
                    key={article.title}
                  >
                    <div className="article-card__top">
                      <span>{article.category}</span>
                      <span>{article.source}</span>
                    </div>
                    <div className="article-card__body">
                      <h3>{article.title}</h3>
                      <p>{article.excerpt}</p>
                    </div>
                    <div className="article-card__foot">
                      <time>{article.date}</time>
                      <span>
                        Read {article.category === "Research" && article.source.includes("Oxford") ? "event" : "article"}
                        <ArrowUpRight size={17} />
                      </span>
                    </div>
                  </a>
                ))}
              </div>
            ) : (
              <div className="empty-state">
                <Search size={28} strokeWidth={1.5} />
                <h3>No writing found</h3>
                <p>Try another topic or a broader search term.</p>
                <button
                  type="button"
                  className="button button--outline"
                  onClick={() => {
                    setArticleFilter("All");
                    setArticleQuery("");
                  }}
                >
                  Clear all filters
                </button>
              </div>
            )}
          </div>
        </section>

        <section className="book-section" aria-labelledby="book-title">
          <div className="container book-grid">
            <div className="book-kicker" data-reveal>
              <BookOpen size={23} strokeWidth={1.5} />
              <span>Book in progress</span>
            </div>
            <div className="book-content" data-reveal>
              <p className="book-overline">A study of institutions, not just innovation</p>
              <h2 id="book-title">
                From Startup India
                <br />
                to <em>Deep-Tech India</em>
              </h2>
              <p>
                Examining what ISRO, Amul and Vidarbha teach India about building deep-tech
                institutions for the next decade.
              </p>
            </div>
            <div className="book-questions" data-reveal>
              <span>Who becomes the first buyer?</span>
              <span>Where does patient capital come from?</span>
              <span>Who keeps the value when it works?</span>
            </div>
          </div>
        </section>

        <section className="section contact-section" id="contact" aria-labelledby="contact-title">
          <div className="container contact-grid">
            <div className="contact-copy" data-reveal>
              <div className="section-heading__meta">
                <span>05</span>
                <span>Contact</span>
              </div>
              <h2 id="contact-title">
                Have a problem
                <br />
                worth <em>solving?</em>
              </h2>
              <p>
                For conversations on public policy, responsible AI, startup ecosystems, speaking,
                research and mentoring.
              </p>
              <div className="contact-direct">
                <span>Write directly</span>
                <a href={`mailto:${LINKS.email}`}>{LINKS.email}</a>
                <button type="button" onClick={handleCopyEmail} aria-label="Copy email address">
                  {copied ? <Check size={17} /> : <Copy size={17} />}
                  {copied ? "Copied" : "Copy"}
                </button>
              </div>
              <div className="contact-location">
                <MapPin size={17} />
                New Delhi, India · Working across contexts
              </div>
            </div>

            <form className="contact-form" onSubmit={handleSubmit} data-reveal>
              <div className="form-row">
                <label>
                  <span>Your name</span>
                  <input
                    type="text"
                    name="name"
                    autoComplete="name"
                    required
                    placeholder="Name"
                    value={form.name}
                    onChange={(event) => setForm({ ...form, name: event.target.value })}
                  />
                </label>
                <label>
                  <span>Email address</span>
                  <input
                    type="email"
                    name="email"
                    autoComplete="email"
                    required
                    placeholder="you@organisation.com"
                    value={form.email}
                    onChange={(event) => setForm({ ...form, email: event.target.value })}
                  />
                </label>
              </div>
              <label>
                <span>What would you like to discuss?</span>
                <select
                  name="topic"
                  value={form.topic}
                  onChange={(event) => setForm({ ...form, topic: event.target.value })}
                >
                  <option>Policy & advisory</option>
                  <option>Speaking & workshops</option>
                  <option>Founder mentoring</option>
                  <option>Writing & research</option>
                  <option>Responsible AI</option>
                  <option>Something else</option>
                </select>
              </label>
              <label>
                <span>A little context</span>
                <textarea
                  name="message"
                  required
                  minLength={20}
                  rows={5}
                  placeholder="Tell me about the question, programme or idea you’re working on…"
                  value={form.message}
                  onChange={(event) => setForm({ ...form, message: event.target.value })}
                />
              </label>
              <button type="submit" className="button button--dark form-submit">
                Compose email <Send size={17} />
              </button>
              <p className="form-note">
                This opens your email app; no information is stored on this website.
              </p>
              {formStatus && (
                <p className="form-status" role="status">
                  <Check size={16} /> {formStatus}
                </p>
              )}
            </form>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-top">
          <div className="footer-brand">
            <a className="brand brand--footer" href="#home">
              <span className="brand__mark">PD</span>
              <span className="brand__name">
                Pranav <strong>Dwivedi</strong>
              </span>
            </a>
            <p>Empowering minds. Shaping futures. Creating change.</p>
          </div>
          <div className="footer-nav">
            <span>Explore</span>
            {NAV_ITEMS.map((item) => (
              <a key={item.href} href={item.href}>
                {item.label}
              </a>
            ))}
            <a href="#contact">Contact</a>
          </div>
          <div className="footer-nav">
            <span>Elsewhere</span>
            <a href={LINKS.linkedin} target="_blank" rel="noreferrer">
              LinkedIn <ArrowUpRight size={13} />
            </a>
            <a href={LINKS.x} target="_blank" rel="noreferrer">
              X / Twitter <ArrowUpRight size={13} />
            </a>
            <a href={LINKS.instagram} target="_blank" rel="noreferrer">
              Instagram <ArrowUpRight size={13} />
            </a>
            <a href={LINKS.about} target="_blank" rel="noreferrer">
              about.me <ArrowUpRight size={13} />
            </a>
            <a href={`mailto:${LINKS.email}`}>
              Email <Mail size={13} />
            </a>
          </div>
          <div className="footer-actions">
            <span>Keep in touch</span>
            <button type="button" onClick={downloadVCard}>
              <Download size={16} /> Save contact card
            </button>
            <button type="button" onClick={handleShare}>
              {shareLabel === "Link copied" || shareLabel === "Shared" ? (
                <Check size={16} />
              ) : (
                <Share2 size={16} />
              )}
              {shareLabel}
            </button>
          </div>
        </div>
        <div className="container footer-bottom">
          <span>© {new Date().getFullYear()} Pranav Dwivedi</span>
          <span>Views expressed are personal.</span>
          <a href="#home">
            Back to top <ArrowUp size={14} />
          </a>
        </div>
      </footer>

      <DownloadModal open={downloadOpen} onClose={() => setDownloadOpen(false)} />

      <button
        type="button"
        className={`back-to-top ${showBackToTop ? "back-to-top--visible" : ""}`}
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="Back to top"
        tabIndex={showBackToTop ? 0 : -1}
      >
        <ArrowUp size={19} />
      </button>
    </div>
  );
}
