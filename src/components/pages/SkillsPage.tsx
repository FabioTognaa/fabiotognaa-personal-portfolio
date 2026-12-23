import SkillGroupCard from "../ui/SkillGroupCard";
import Reveal from "../ui/Reveal";
import { skillGroups } from "../../lib/skills";
import { certificates } from "../../lib/certificates";
import CertificateCard from "../ui/CertificateCard";
const GROUP_ORDER = ["backend", "AI", "frontend", "tooling", "foundations"];

// Ordina secondo GROUP_ORDER, ma tiene in coda i gruppi non elencati: un id
// nuovo aggiunto a skills.ts non sparisce più dalla pagina.
const orderOf = (id: string) => {
  const position = GROUP_ORDER.indexOf(id);
  return position === -1 ? GROUP_ORDER.length : position;
};

const groups = [...skillGroups].sort((a, b) => orderOf(a.id) - orderOf(b.id));

function SkillsPage() {
  return (
    <>
      <section
        id="competenze"
        className="section-pad scroll-mt-header relative mx-auto max-w-7xl overflow-hidden xl:max-w-[88rem]"
        aria-labelledby="skills-heading"
      >
        <Reveal className="skills-intro relative">
          <div className="skills-intro__head">
            <p className="section-label">Competenze</p>
            <h1
              id="skills-heading"
              className="section-heading mt-3 max-w-[16ch]"
            >
              Stack personale
            </h1>
          </div>
        </Reveal>

        <div className="cascade relative">
          {groups.map((group) => (
            <Reveal
              key={group.id}
              className={"skills-layout__item"}
            >
              <SkillGroupCard group={group} />
            </Reveal>
          ))}
        </div>
      </section>
      <section
        id="certificati"
        className="section-pad relative mx-auto max-w-7xl overflow-hidden pt-0 xl:max-w-[88rem]"
        aria-labelledby="certifications-heading"
      >
        <Reveal className="skills-intro relative">
          <div className="skills-intro__head">
            <h2
              id="certifications-heading"
              className="section-heading mt-3 max-w-[16ch]"
            >
              Certificazioni
            </h2>
          </div>
        </Reveal>
        <div className="cascade relative">
          {certificates.map((certificate) => (
            <Reveal key={certificate.id} className={"skills-layout__item"}>
              <CertificateCard certificate={certificate} />
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}

export default SkillsPage;
