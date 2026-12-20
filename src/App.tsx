import { useEffect, useState } from 'react';
import {
  ArrowDown,
  ArrowRight,
  Check,
  CheckCircle2,
  Coins,
  Compass,
  Copy,
  ExternalLink,
  HeartHandshake,
  Leaf,
  MessageCircle,
  Moon,
  Recycle,
  Scale,
  ShieldCheck,
  Smartphone,
  Store,
  Sun,
  Users
} from 'lucide-react';
import { CONTENT, type GuideTabContent, type Lang, type PersonaCard } from './data/content';
import { useRecyTheme } from './theme/colorTheme';
import { CrecyWordmark, DetrashMark, RecyV2Logo } from './components/RecyLogos';
import { LightModeGuide } from './components/LightModeGuide';

const APP_RECY_URL = 'https://app.recy.life';
const STAKING_RECY_URL = 'https://staking.recy.life';
const LANG_STORAGE_KEY = 'recy_lp_lang';

function getInitialLang(): Lang {
  if (typeof window === 'undefined') return 'pt';
  try {
    const params = new URLSearchParams(window.location.search);
    const urlLang = params.get('lang');
    if (urlLang === 'en' || urlLang === 'pt') return urlLang;
    const stored = window.localStorage.getItem(LANG_STORAGE_KEY);
    if (stored === 'en' || stored === 'pt') return stored;
  } catch {
    // Default to Brazilian Portuguese
  }
  return 'pt';
}

export default function App() {
  const [lang, setLang] = useState<Lang>(() => getInitialLang());
  const { isDayMode, toggleTheme } = useRecyTheme();
  const [activeLoopId, setActiveLoopId] = useState<string>('collect');
  const [activeGuideTab, setActiveGuideTab] = useState<GuideTabContent['id']>('wallet');
  const [selectedPersonaId, setSelectedPersonaId] = useState<PersonaCard['id']>('businesses');
  const [copiedLink, setCopiedLink] = useState<boolean>(false);

  const t = CONTENT[lang];

  useEffect(() => {
    document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en';
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // Ignore storage errors
    }
  }, [lang]);

  const activeLoopNode =
    t.section2.loopNodes.find((n) => n.id === activeLoopId) || t.section2.loopNodes[0];

  const selectedPersona =
    t.section4.personas.find((p) => p.id === selectedPersonaId) || t.section4.personas[0];

  const handleCopyPageLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopiedLink(true);
      window.setTimeout(() => setCopiedLink(false), 2200);
    } catch {
      // Clipboard unavailable
    }
  };

  const whatsappHref = `https://wa.me/?text=${encodeURIComponent(
    `${t.section4.whatsappShareText} ${typeof window !== 'undefined' ? window.location.href : APP_RECY_URL}`
  )}`;

  const personaIcon = (id: PersonaCard['id']) => {
    switch (id) {
      case 'residents':
        return <Recycle size={21} />;
      case 'businesses':
        return <Store size={21} />;
      case 'tourists':
        return <HeartHandshake size={21} />;
      case 'validators':
        return <ShieldCheck size={21} />;
    }
  };

  const pillarIcons = [
    <Recycle key="recycle" size={22} />,
    <ShieldCheck key="shield" size={22} />,
    <Coins key="coins" size={22} />
  ];

  return (
    <div className="page-root">
      {/* ================================================================
          STICKY HEADER
         ================================================================ */}
      <header className="site-header">
        <div className="container header-inner">
          <a href="#recy-network" className="header-brand" aria-label="Recy Network Home">
            <RecyV2Logo height={40} isDayMode={isDayMode} />
          </a>

          <nav className="header-nav" aria-label="Primary">
            <a href="#recy-network">{t.nav.s1}</a>
            <a href="#crecy">{t.nav.s2}</a>
            <a href="#how-to-use">{t.nav.s3}</a>
            <a href="#join">{t.nav.s4}</a>
          </nav>

          <div className="header-actions">
            <div className="lang-switch" role="group" aria-label="Language">
              <button
                type="button"
                className={`lang-btn brand-heading ${lang === 'pt' ? 'is-active' : ''}`}
                onClick={() => setLang('pt')}
                aria-pressed={lang === 'pt'}
              >
                PT-BR
              </button>
              <button
                type="button"
                className={`lang-btn brand-heading ${lang === 'en' ? 'is-active' : ''}`}
                onClick={() => setLang('en')}
                aria-pressed={lang === 'en'}
              >
                EN
              </button>
            </div>

            <button
              type="button"
              className="theme-btn"
              onClick={toggleTheme}
              title={isDayMode ? t.meta.nightLabel : t.meta.dayLabel}
              aria-label={isDayMode ? t.meta.nightLabel : t.meta.dayLabel}
            >
              {isDayMode ? <Moon size={17} /> : <Sun size={17} />}
            </button>

            <a
              href={APP_RECY_URL}
              target="_blank"
              rel="noreferrer"
              className="btn-primary btn-sm brand-heading header-cta-desktop"
            >
              <span>{t.meta.openApp}</span>
              <ExternalLink size={14} />
            </a>
          </div>
        </div>
      </header>

      <main>
        {/* ==============================================================
            SECTION 1: SHORT DESCRIPTION OF THE RECY NETWORK
           ============================================================== */}
        <section id="recy-network" className="lp-section hero-section">
          <div className="container">
            <div className="hero-grid">
              <div>
                <div className="eyebrow brand-heading">
                  <Leaf size={15} />
                  <span>{t.section1.eyebrow}</span>
                </div>

                <h1 className="hero-title brand-heading">
                  {t.section1.title}
                  <span className="hero-title-highlight">{t.section1.titleHighlight}</span>
                </h1>

                <p className="hero-lead">{t.section1.lead}</p>

                <div className="hero-cta-row">
                  <a
                    href={APP_RECY_URL}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-primary brand-heading"
                  >
                    <span>{t.section1.ctaPrimary}</span>
                    <ArrowRight size={18} />
                  </a>
                  <a href="#how-to-use" className="btn-secondary brand-heading">
                    <span>{t.section1.ctaSecondary}</span>
                    <ArrowDown size={17} />
                  </a>
                </div>
              </div>

              {/* Official Recy Brand Impact Card */}
              <div className="hero-visual-card">
                <div className="hero-visual-top">
                  <div className="hero-brand-lockup">
                    <DetrashMark size={30} />
                    <CrecyWordmark height={17} color={isDayMode ? '#047843' : '#4ade80'} />
                  </div>
                  <span className="pill-emerald">{t.section1.visualBadge}</span>
                </div>

                <div className="hero-equation-box">
                  <div className="hero-eq-row">
                    <span className="hero-eq-icon">
                      <Recycle size={20} />
                    </span>
                    <span className="brand-heading">{t.section1.visualEquationLeft}</span>
                  </div>

                  <div className="hero-eq-divider">
                    <ArrowDown size={16} />
                    <span>app.recy.life</span>
                  </div>

                  <div className="hero-eq-row">
                    <span className="hero-eq-icon">
                      <Coins size={20} />
                    </span>
                    <span className="brand-heading">{t.section1.visualEquationRight}</span>
                  </div>
                </div>

                <div className="hero-stats-grid">
                  {t.section1.visualStats.map((stat) => (
                    <div key={stat.label} className="hero-stat">
                      <strong className="brand-heading">{stat.value}</strong>
                      <span>{stat.label}</span>
                    </div>
                  ))}
                </div>

                <p className="hero-visual-caption">
                  <Smartphone size={17} style={{ flexShrink: 0, marginTop: 2, color: '#01a75b' }} />
                  <span>{t.section1.visualCaption}</span>
                </p>
              </div>
            </div>

            <div className="pillars-wrap">
              <h2 className="pillars-heading brand-heading">{t.section1.pillarsTitle}</h2>
              <div className="pillars-grid">
                {t.section1.pillars.map((pillar, idx) => (
                  <article key={pillar.title} className="pillar-card">
                    <div className="pillar-icon">{pillarIcons[idx]}</div>
                    <h3 className="brand-heading">{pillar.title}</h3>
                    <p>{pillar.body}</p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ==============================================================
            SECTION 2: cRECY — LOCAL INDEPENDENCE, COMMUNITY CURRENCY & TOURIST IMPACT
           ============================================================== */}
        <section id="crecy" className="lp-section">
          <div className="container">
            <div className="crecy-header-row">
              <div className="eyebrow brand-heading" style={{ marginBottom: 0 }}>
                <Compass size={15} />
                <span>{t.section2.eyebrow}</span>
              </div>
              <div className="crecy-logo-badge">
                <CrecyWordmark height={18} color="#01a75b" />
              </div>
            </div>

            <div className="section-header">
              <h2 className="section-title brand-heading">{t.section2.title}</h2>
              <p className="section-lead">{t.section2.lead}</p>
            </div>

            {/* Independence Callout */}
            <div className="independence-callout">
              <div className="independence-icon">
                <Leaf size={22} />
              </div>
              <div>
                <h3 className="brand-heading">{t.section2.independenceCalloutTitle}</h3>
                <p>{t.section2.independenceCalloutBody}</p>
              </div>
            </div>

            {/* Two Core Roles of cRECY */}
            <div className="dual-cards-grid">
              {t.section2.cards.map((card, index) => (
                <article key={card.title} className="dual-card">
                  <div className="dual-card-top">
                    <span className="pill-emerald">{card.tag}</span>
                    <span className="dual-card-icon">
                      {index === 0 ? <Store size={22} /> : <HeartHandshake size={22} />}
                    </span>
                  </div>
                  <h3 className="brand-heading">{card.title}</h3>
                  <p>{card.body}</p>
                  <ul className="clean-bullet-list">
                    {card.bullets.map((item) => (
                      <li key={item}>
                        <CheckCircle2 size={18} />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>

            {/* Interactive 4-Step Circular Destination Loop */}
            <div className="loop-box">
              <div className="loop-head">
                <div>
                  <h3 className="brand-heading">{t.section2.loopTitle}</h3>
                  <p>{t.section2.loopSubtitle}</p>
                </div>
                <span className="pill-emerald">{t.section2.loopHint}</span>
              </div>

              <div className="loop-nodes-grid" role="tablist" aria-label={t.section2.loopTitle}>
                {t.section2.loopNodes.map((node) => {
                  const isActive = node.id === activeLoopNode.id;
                  return (
                    <button
                      key={node.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      className={`loop-node-btn ${isActive ? 'is-active' : ''}`}
                      onClick={() => setActiveLoopId(node.id)}
                    >
                      <span className="loop-node-step brand-heading">{node.step}</span>
                      <span className="loop-node-title brand-heading">{node.title}</span>
                      <span className="loop-node-short">{node.shortDesc}</span>
                    </button>
                  );
                })}
              </div>

              <div className="loop-detail-bar" role="tabpanel">
                <span className="loop-detail-badge brand-heading">
                  {activeLoopNode.step} • {activeLoopNode.title}
                </span>
                <p>{activeLoopNode.detail}</p>
              </div>
            </div>
          </div>
        </section>

        {/* ==============================================================
            SECTION 3: HOW TO USE app.recy.life ON LIGHT MODE + BRAZILIAN P2P REGULATION
           ============================================================== */}
        <section id="how-to-use" className="lp-section">
          <div className="container">
            <div className="section-header">
              <div className="eyebrow brand-heading">
                <Smartphone size={15} />
                <span>{t.section3.eyebrow}</span>
              </div>
              <h2 className="section-title brand-heading">{t.section3.title}</h2>
              <p className="section-lead">{t.section3.lead}</p>
            </div>

            {/* Light Mode Reminder Strip */}
            <div className="light-mode-banner">
              <div className="light-mode-banner-copy">
                <strong className="brand-heading">{t.section3.lightModeBannerTitle}</strong>
                <p>{t.section3.lightModeBannerBody}</p>
              </div>
              <div className="light-mode-visual-switch" aria-hidden="true">
                <span className="visual-sun-pill">
                  <Sun size={16} />
                </span>
                <div className="visual-mode-pill brand-heading">
                  <span className="off">{t.section3.standardSwitchLabel}</span>
                  <span className="on">{t.section3.lightModeSwitchLabel}</span>
                </div>
              </div>
            </div>

            {/* Interactive 4-Tab Light Mode Guide */}
            <LightModeGuide
              tabs={t.section3.tabs}
              activeTabId={activeGuideTab}
              onSelectTab={setActiveGuideTab}
              lightLabel={t.section3.lightModeSwitchLabel}
              standardLabel={t.section3.standardSwitchLabel}
              isDayMode={isDayMode}
            />

            {/* Brazilian Regulation & Business P2P Safety Card */}
            <div className="compliance-card">
              <div className="compliance-head">
                <div className="compliance-shield">
                  <Scale size={26} />
                </div>
                <div>
                  <span className="pill-emerald">{t.section3.compliance.eyebrow}</span>
                  <h3 className="brand-heading">{t.section3.compliance.title}</h3>
                  <p>{t.section3.compliance.lead}</p>
                </div>
              </div>

              <div className="compliance-grid">
                {t.section3.compliance.points.map((point) => (
                  <article key={point.title} className="compliance-item">
                    <span className="compliance-badge brand-heading">{point.badge}</span>
                    <h4 className="brand-heading">{point.title}</h4>
                    <p>{point.body}</p>
                  </article>
                ))}
              </div>

              <div className="compliance-checklist">
                <h4 className="brand-heading">{t.section3.compliance.summaryStepsTitle}</h4>
                <ul className="clean-bullet-list">
                  {t.section3.compliance.summarySteps.map((item) => (
                    <li key={item}>
                      <CheckCircle2 size={18} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <p className="compliance-disclaimer">{t.section3.compliance.disclaimer}</p>
            </div>
          </div>
        </section>

        {/* ==============================================================
            SECTION 4: INVITATION TO TAKE PART
           ============================================================== */}
        <section id="join" className="lp-section join-section">
          <div className="container">
            <div className="section-header">
              <div className="eyebrow brand-heading">
                <Users size={15} />
                <span>{t.section4.eyebrow}</span>
              </div>
              <h2 className="section-title brand-heading">{t.section4.title}</h2>
              <p className="section-lead">{t.section4.lead}</p>
            </div>

            <div className="personas-grid" role="tablist" aria-label={t.section4.eyebrow}>
              {t.section4.personas.map((persona) => {
                const isSelected = persona.id === selectedPersona.id;
                return (
                  <button
                    key={persona.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    className={`persona-card ${isSelected ? 'is-selected' : ''}`}
                    onClick={() => setSelectedPersonaId(persona.id)}
                  >
                    <div className="persona-icon-wrap">{personaIcon(persona.id)}</div>
                    <span className="persona-role-tag brand-heading">{persona.roleLabel}</span>
                    <h3 className="brand-heading">{persona.title}</h3>
                    <p>{persona.description}</p>
                    <span className="persona-cta-hint brand-heading">
                      <span>{persona.ctaLabel}</span>
                      <ArrowRight size={15} />
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Selected Role Starter Card */}
            <div className="starter-box" role="tabpanel">
              <div>
                <h3 className="brand-heading">
                  {t.section4.starterTitle} {selectedPersona.roleLabel}
                </h3>
                <p className="starter-sub">{t.section4.starterSubtitle}</p>
                <ol className="starter-list">
                  {selectedPersona.checklist.map((step, idx) => (
                    <li key={step}>
                      <span className="starter-num brand-heading">{idx + 1}</span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="starter-actions">
                <a
                  href={APP_RECY_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-primary brand-heading"
                >
                  <span>{t.section4.openAppBtn}</span>
                  <ExternalLink size={17} />
                </a>

                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-outline-light brand-heading"
                >
                  <MessageCircle size={17} />
                  <span>{t.section4.shareWhatsappBtn}</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyPageLink}
                  className="btn-outline-light brand-heading"
                >
                  {copiedLink ? <Check size={17} color="#4ade80" /> : <Copy size={17} />}
                  <span>{copiedLink ? t.section4.copiedLinkBtn : t.section4.copyLinkBtn}</span>
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* ================================================================
          FOOTER
         ================================================================ */}
      <footer className="site-footer">
        <div className="container">
          <div className="footer-grid">
            <div>
              <div className="footer-logos">
                <RecyV2Logo height={38} forceLightWordmark />
                <CrecyWordmark height={16} color="#01a75b" />
                <DetrashMark size={26} />
              </div>
              <p className="footer-tagline">{t.footer.tagline}</p>
            </div>

            <div className="footer-col">
              <h4 className="brand-heading">{t.footer.linksTitle}</h4>
              <ul className="footer-links">
                <li>
                  <a href={APP_RECY_URL} target="_blank" rel="noreferrer">
                    {t.footer.appLink}
                  </a>
                </li>
                <li>
                  <a href={STAKING_RECY_URL} target="_blank" rel="noreferrer">
                    {t.footer.stakingLink}
                  </a>
                </li>
                <li>
                  <a href="#recy-network">{t.nav.s1}</a>
                </li>
                <li>
                  <a href="#how-to-use">{t.nav.s3}</a>
                </li>
              </ul>
            </div>

            <div className="footer-col">
              <h4 className="brand-heading">{t.footer.communityTitle}</h4>
              <ul className="footer-links">
                <li>
                  <a href="https://instagram.com/detrash_org" target="_blank" rel="noreferrer">
                    Instagram (PT-BR): @detrash_org
                  </a>
                </li>
                <li>
                  <a href="https://instagram.com/detrash.global" target="_blank" rel="noreferrer">
                    Instagram (Global): @detrash.global
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="footer-bottom">
            <span>{t.footer.copyright}</span>
            <span>app.recy.life • PT-BR / EN</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
