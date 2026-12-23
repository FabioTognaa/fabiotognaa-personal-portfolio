import type { Certificate } from "../../lib/types";

function CertificateCard({ certificate }: { certificate: Certificate }) {
  return (
    <article className="max-w-4xl">
      <header className="skill-card__header relative">
        <h2 className="skill-card__title">{certificate.title}</h2>
      </header>

      <ul
        className="skill-card__tags relative flex flex-wrap pt-5"
        aria-label={`Certificati: ${certificate.title}`}
      >
        {certificate.links.map((link) => (
          <li key={link.href}>
            <a
              className="skill-tag hover:border-accent-glow transition-all duration-150 hover:-translate-y-1"
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              {link.label}
              <span className="sr-only"> (si apre in una nuova scheda)</span>
            </a>
          </li>
        ))}
      </ul>
    </article>
  );
}

export default CertificateCard;
