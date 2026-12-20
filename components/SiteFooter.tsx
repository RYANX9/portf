import Link from "next/link";

const EMAIL = "ahmed.messaad@outlook.com";

export default function SiteFooter() {
  return (
    <footer className="sf" aria-label="Site footer">
      <div className="sf-grid">
        <div className="sf-lead">
          <svg aria-hidden="true" width="36" height="36" viewBox="0 0 20 20">
            <line x1="4" y1="10" x2="16" y2="10" stroke="#fff" strokeWidth="2" />
            <circle cx="4" cy="10" r="3" fill="#fff" />
            <circle cx="16" cy="10" r="2.6" fill="none" stroke="#fff" strokeWidth="2" />
          </svg>
          <p>Medical AI research, with the caveats kept in.</p>
        </div>
        <nav className="sf-cols" aria-label="Footer links">
          <div>
            <p className="sf-h">Work</p>
            <ul>
              <li><Link href="/projects/hemavision">HemaVision</Link></li>
              <li><Link href="/projects/airm-brain-tumor-mri-classification">AIRM</Link></li>
              <li><Link href="/projects/medical-treatment-drl">Medical Treatment DRL</Link></li>
            </ul>
          </div>
          <div>
            <p className="sf-h">Profiles</p>
            <ul>
              <li><a href="https://github.com/RYANX9" rel="noopener noreferrer">GitHub</a></li>
              <li><a href="https://linkedin.com/in/ahmedmessaad" rel="noopener noreferrer">LinkedIn</a></li>
              <li><a href="https://kaggle.com/ahmedmessaad" rel="noopener noreferrer">Kaggle</a></li>
            </ul>
          </div>
          <div className="sf-contact">
            <p className="sf-h">Contact</p>
            <p>
              For research collaboration or a medical AI project, write to{" "}
              <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.
            </p>
          </div>
        </nav>
      </div>
      <div className="sf-bar">
        <p>© 2026 Ahmed Messaad</p>
        <p>Personal academic website</p>
      </div>
    </footer>
  );
}
