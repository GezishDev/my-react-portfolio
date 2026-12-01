import { useState, useEffect } from "react";
import { FiExternalLink, FiChevronDown, FiChevronUp, FiAward, FiCheckCircle, FiShield, FiMapPin, FiUsers, FiLayers, FiEye, FiMinus, FiMaximize2, FiX, FiDownload } from "react-icons/fi";
import { FaTrophy } from "react-icons/fa";
import { useTranslation } from "../context/LanguageContext";
import "../styles/Certifications.css";

const verifiedCoursework = [
  // Top 4 Featured Row
  {
    id: "cisco-cybersec",
    title: "Introduction to Cybersecurity",
    issuer: "Cisco Networking Academy",
    designation: "Coursework",
    fileLink: "/certs/cisco-intro-cybersecurity.pdf",
    isPdf: true,
    featured: true,
  },
  {
    id: "cisco-enterprise-net",
    title: "Enterprise Networking, Security, and Automation",
    issuer: "Cisco Networking Academy",
    designation: "Coursework",
    fileLink: "/certs/cisco-ccna-enterprise-networking.png",
    isPdf: false,
    featured: true,
  },
  {
    id: "cisco-switching-routing",
    title: "Switching, Routing and Wireless Essentials",
    issuer: "Cisco Networking Academy",
    designation: "Coursework",
    fileLink: "/certs/cisco-ccna-switching-routing.png",
    isPdf: false,
    featured: true,
  },
  {
    id: "ai-safari",
    title: "AI Safari",
    issuer: null, // Issuer unknown: show title only, no issuer
    designation: "Certificate",
    fileLink: "/certs/ai-safari.pdf",
    isPdf: true,
    featured: true,
  },
  // Additional Coursework in Expander
  {
    id: "cisco-intro-net",
    title: "Introduction to Networks",
    issuer: "Cisco Networking Academy",
    designation: "Coursework",
    fileLink: "/certs/cisco-ccna-intro-networks.png",
    isPdf: false,
    featured: false,
  },
  {
    id: "cisco-python-1",
    title: "Python Essentials 1",
    issuer: "Cisco / Python Institute",
    designation: "Coursework",
    fileLink: "/certs/cisco-python-essentials-1.pdf",
    isPdf: true,
    featured: false,
  },
  {
    id: "cisco-os-basics",
    title: "Operating Systems Basics",
    issuer: "Cisco / NDG",
    designation: "Coursework",
    fileLink: "/certs/cisco-operating-systems-basics.pdf",
    isPdf: true,
    featured: false,
  },
  {
    id: "cisco-hardware",
    title: "Computer Hardware Basics",
    issuer: "Cisco Networking Academy",
    designation: "Coursework",
    fileLink: null,
    isPdf: false,
    featured: false,
  },
  {
    id: "cisco-english-it",
    title: "English for IT 1",
    issuer: "Cisco Networking Academy",
    designation: "Coursework",
    fileLink: null,
    isPdf: false,
    featured: false,
  },
  {
    id: "ibm-design",
    title: "IBM Design",
    issuer: "IBM",
    designation: "Credly Badge",
    fileLink: null,
    credlyUrl: "https://www.credly.com/users/gezahegn-abera",
    isPdf: false,
    featured: false,
  },
  {
    id: "ibm-data-lit",
    title: "IBM Data Literacy",
    issuer: "IBM",
    designation: "Credly Badge",
    fileLink: "/certs/ai-literacy-badge.pdf",
    credlyUrl: "https://www.credly.com/users/gezahegn-abera",
    isPdf: true,
    featured: false,
  },
];

const Certifications = () => {
  const { t } = useTranslation();
  const [showAll, setShowAll] = useState(false);
  const [certModalState, setCertModalState] = useState("closed"); // "closed" | "open" | "minimized"

  const openCertModal = () => setCertModalState("open");
  const minimizeCertModal = () => setCertModalState("minimized");
  const closeCertModal = () => setCertModalState("closed");

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape" && certModalState === "open") {
        setCertModalState("closed");
      }
    };

    if (certModalState === "open") {
      window.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [certModalState]);

  const featuredList = verifiedCoursework.filter((item) => item.featured);
  const remainingList = verifiedCoursework.filter((item) => !item.featured);

  return (
    <section id="certifications" className="certs-section">
      <div className="container">
        <header className="section-header">
          <span className="section-eyebrow">{t("certs.eyebrow")}</span>
          <h2 className="section-title">{t("certs.title")}</h2>
          <p className="section-description">{t("certs.description")}</p>
        </header>

        {/* Hackathon Achievement Highlight Card */}
        <article className="achievement-feature-card card" aria-label="Cursor AI Hackathon 2026--Winner">
          <div className="achievement-feature-glow" aria-hidden="true" />
          <div className="achievement-feature-content">
            <div className="achievement-main-group">
              <div className="achievement-trophy-box" aria-hidden="true">
                <FaTrophy className="achievement-trophy-icon" />
              </div>

              <div className="achievement-feature-body">
                <div className="achievement-meta-header">
                  <span className="status-chip achievement-winner-chip">
                    <span className="status-dot" />
                    {t("certs.achievement_badge")}
                  </span>
                  <span className="achievement-eyebrow-tag">
                    {t("certs.achievement_eyebrow")}
                  </span>
                </div>

                <h3 className="achievement-event-title">
                  {t("certs.achievement_event")}
                </h3>

                <div className="achievement-details-grid">
                  <div className="achievement-detail-item">
                    <FiMapPin aria-hidden="true" className="achievement-detail-icon" />
                    <span className="achievement-detail-label">{t("certs.achievement_location_label")}:</span>
                    <span className="achievement-detail-value">{t("certs.achievement_location")}</span>
                  </div>
                  <div className="achievement-detail-item">
                    <FiUsers aria-hidden="true" className="achievement-detail-icon" />
                    <span className="achievement-detail-label">{t("certs.achievement_team_label")}:</span>
                    <span className="achievement-detail-value">{t("certs.achievement_team")}</span>
                  </div>
                  <div className="achievement-detail-item">
                    <FiLayers aria-hidden="true" className="achievement-detail-icon" />
                    <span className="achievement-detail-label">{t("certs.achievement_project_label")}:</span>
                    <span className="achievement-detail-value achievement-project-name">{t("certs.achievement_project")}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="achievement-cta-group">
              <button
                type="button"
                onClick={openCertModal}
                className="btn btn-secondary achievement-cert-btn"
                aria-label={`${t("certs.view_cert")} for ${t("certs.achievement_event")}`}
              >
                <FiEye aria-hidden="true" className="btn-icon-eye" />
                <span>{t("certs.view_cert")}</span>
              </button>
            </div>
          </div>
        </article>

        {/* Official Credly Verification Banner Card */}
        <div className="credly-banner-card card">
          <div className="credly-banner-glow" aria-hidden="true" />
          <div className="credly-banner-content">
            <div className="credly-brand-group">
              <div className="credly-badge-icon-box" aria-hidden="true">
                <svg
                  className="credly-brand-svg"
                  viewBox="0 0 48 48"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <circle cx="24" cy="20" r="14" fill="url(#credlyGrad)" stroke="#FF6B00" strokeWidth="1.5" />
                  <path d="M18 20L22 24L30 16" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M17 31L14 42L24 37L34 42L31 31" fill="url(#credlyRibbon)" stroke="#FF6B00" strokeWidth="1.5" strokeLinejoin="round" />
                  <defs>
                    <linearGradient id="credlyGrad" x1="10" y1="6" x2="38" y2="34" gradientUnits="userSpaceOnUse">
                      <stop stopColor="#FF7A00" />
                      <stop offset="1" stopColor="#E05300" />
                    </linearGradient>
                    <linearGradient id="credlyRibbon" x1="14" y1="31" x2="34" y2="42" gradientUnits="userSpaceOnUse">
                      <stop stopColor="#E05300" />
                      <stop offset="1" stopColor="#A83200" />
                    </linearGradient>
                  </defs>
                </svg>
              </div>

              <div className="credly-text-info">
                <div className="credly-meta-tag-row">
                  <span className="status-chip credly-chip">
                    <span className="status-dot credly-dot"></span>
                    {t("certs.credly_badge")}
                  </span>
                  <span className="credly-auth-tag">
                    <FiCheckCircle aria-hidden="true" />
                    <span>Authenticated Registry</span>
                  </span>
                </div>
                <h3 className="credly-banner-title">{t("certs.credly_title")}</h3>
                <p className="credly-banner-desc">{t("certs.credly_desc")}</p>
                <div className="credly-meta-pills">
                  <span className="credly-pill">
                    <FiShield aria-hidden="true" className="pill-icon" />
                    <span>IBM & Partner Badges</span>
                  </span>
                  <span className="credly-pill">
                    <FiCheckCircle aria-hidden="true" className="pill-icon" />
                    <span>Publicly Verifiable</span>
                  </span>
                </div>
              </div>
            </div>

            <div className="credly-cta-group">
              <a
                href="https://www.credly.com/users/gezahegn-abera"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary credly-profile-btn"
                aria-label="View My Credly Profile (opens in new tab)"
              >
                <span>{t("certs.credly_btn")}</span>
                <FiExternalLink aria-hidden="true" className="btn-icon-ext" />
              </a>
              <span className="credly-url-display">
                <code>credly.com/users/gezahegn-abera</code>
              </span>
            </div>
          </div>
        </div>

        {/* Featured Credential Cards Grid */}
        <div className="certs-grid">
          {featuredList.map((item) => (
            <article key={item.id} className="cert-card card">
              <div className="cert-top-bar">
                <span className={`status-chip ${item.designation.includes("Credly") ? "credly-card-chip" : "coursework"}`}>
                  {item.designation}
                </span>
                <span className="cert-icon-decor">
                  <FiAward aria-hidden="true" />
                </span>
              </div>
              <h3 className="cert-name">{item.title}</h3>
              {item.issuer && <p className="cert-issuer">{item.issuer}</p>}
              <div className="cert-footer">
                {item.fileLink ? (
                  <a
                    href={item.fileLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="cert-doc-link"
                    aria-label={`View document for ${item.title}`}
                  >
                    <span>{t("certs.view_cert")}</span>
                    <FiExternalLink aria-hidden="true" />
                  </a>
                ) : item.credlyUrl ? (
                  <a
                    href={item.credlyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="cert-doc-link credly-doc-link"
                    aria-label={`Verify ${item.title} on Credly`}
                  >
                    <span>Verify on Credly</span>
                    <FiExternalLink aria-hidden="true" />
                  </a>
                ) : (
                  <span className="cert-doc-status" style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>
                    {t("certs.completed")}
                  </span>
                )}
              </div>
            </article>
          ))}
        </div>

        {/* Accessible Expander for Additional Coursework */}
        {remainingList.length > 0 && (
          <div className="certs-expander-wrapper">
            <button
              type="button"
              className="btn btn-secondary expander-btn"
              onClick={() => setShowAll(!showAll)}
              aria-expanded={showAll}
              aria-controls="additional-coursework-grid"
            >
              <span>
                {showAll
                  ? t("certs.show_fewer")
                  : `${t("certs.show_all")} (+${remainingList.length})`}
              </span>
              {showAll ? <FiChevronUp aria-hidden="true" /> : <FiChevronDown aria-hidden="true" />}
            </button>

            {showAll && (
              <div id="additional-coursework-grid" className="certs-grid expanded-grid">
                {remainingList.map((item) => (
                  <article key={item.id} className="cert-card card">
                    <div className="cert-top-bar">
                      <span className={`status-chip ${item.designation.includes("Credly") ? "credly-card-chip" : "coursework"}`}>
                        {item.designation}
                      </span>
                      <span className="cert-icon-decor">
                        <FiAward aria-hidden="true" />
                      </span>
                    </div>
                    <h3 className="cert-name">{item.title}</h3>
                    {item.issuer && <p className="cert-issuer">{item.issuer}</p>}
                    <div className="cert-footer">
                      {item.fileLink ? (
                        <a
                          href={item.fileLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="cert-doc-link"
                          aria-label={`View document for ${item.title}`}
                        >
                          <span>{t("certs.view_cert")}</span>
                          <FiExternalLink aria-hidden="true" />
                        </a>
                      ) : item.credlyUrl ? (
                        <a
                          href={item.credlyUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="cert-doc-link credly-doc-link"
                          aria-label={`Verify ${item.title} on Credly`}
                        >
                          <span>Verify on Credly</span>
                          <FiExternalLink aria-hidden="true" />
                        </a>
                      ) : (
                        <span className="cert-doc-status" style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>
                          {t("certs.completed")}
                        </span>
                      )}
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* In-Page Certificate Popup Modal */}
      {certModalState === "open" && (
        <div
          className="cert-modal-backdrop"
          onClick={closeCertModal}
          role="presentation"
        >
          <div
            className="cert-modal-container"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="cert-modal-title"
          >
            <div className="cert-modal-header">
              <div className="cert-modal-meta">
                <span className="status-chip achievement-winner-chip">
                  <span className="status-dot" />
                  {t("certs.achievement_badge")}
                </span>
                <h3 id="cert-modal-title" className="cert-modal-title">
                  {t("certs.achievement_event")}
                </h3>
              </div>

              <div className="cert-modal-window-controls">
                <button
                  type="button"
                  className="cert-window-btn"
                  onClick={minimizeCertModal}
                  aria-label={t("certs.minimize_modal")}
                  title={t("certs.minimize_modal")}
                >
                  <FiMinus aria-hidden="true" />
                </button>
                <button
                  type="button"
                  className="cert-window-btn cert-window-close-btn"
                  onClick={closeCertModal}
                  aria-label={t("certs.close_modal")}
                  title={t("certs.close_modal")}
                >
                  <FiX aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="cert-modal-preview">
              <img
                src="/certs/cursor-ai-hackathon-2026-certificate.webp"
                alt="Cursor Hackathon Jimma 2nd Place Certificate of Achievement presented to Gezahegn Abera"
                className="cert-modal-img"
              />
            </div>

            <div className="cert-modal-footer">
              <button
                type="button"
                className="btn btn-secondary cert-modal-action-btn"
                onClick={closeCertModal}
              >
                <span>{t("certs.close_modal")}</span>
              </button>
              <a
                href="/certs/cursor-ai-hackathon-2026-certificate.pdf"
                download="Gezahegn_Abera_Cursor_Hackathon_2026_Certificate.pdf"
                className="btn btn-primary cert-modal-action-btn"
              >
                <FiDownload aria-hidden="true" />
                <span>{t("certs.download_pdf")}</span>
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Minimized Floating Certificate Pill */}
      {certModalState === "minimized" && (
        <div
          className="cert-minimized-dock"
          role="region"
          aria-label="Minimized certificate viewer"
        >
          <button
            type="button"
            className="cert-minimized-restore-area"
            onClick={openCertModal}
            aria-label={`${t("certs.restore_modal")}: ${t("certs.achievement_event")}`}
          >
            <span className="cert-minimized-icon" aria-hidden="true">
              <FaTrophy />
            </span>
            <span className="cert-minimized-text">
              <span className="cert-minimized-title">{t("certs.achievement_event")}</span>
              <span className="cert-minimized-sub">{t("certs.achievement_badge")}</span>
            </span>
          </button>
          <div className="cert-minimized-controls">
            <button
              type="button"
              className="cert-window-btn"
              onClick={openCertModal}
              aria-label={t("certs.restore_modal")}
              title={t("certs.restore_modal")}
            >
              <FiMaximize2 aria-hidden="true" />
            </button>
            <button
              type="button"
              className="cert-window-btn cert-window-close-btn"
              onClick={closeCertModal}
              aria-label={t("certs.close_modal")}
              title={t("certs.close_modal")}
            >
              <FiX aria-hidden="true" />
            </button>
          </div>
        </div>
      )}
    </section>
  );
};

export default Certifications;
