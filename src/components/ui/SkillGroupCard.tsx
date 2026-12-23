import LazySkillIcon from "./LazySkillIcon";
import type { SkillGroup } from "../../lib/types";

function SkillGroupCard({ group }: { group: SkillGroup }) {
  return (
    <article
      className="max-w-4xl"
    >
      <header className="skill-card__header relative">
        <h2 className="skill-card__title">{group.title}</h2>
        <p className="skill-card__summary">{group.summary}</p>
      </header>

      <ul
        className="skill-card__tags relative flex flex-wrap pt-5"
        aria-label={`Competenze: ${group.title}`}
      >
        {group.items.map((item) => {
          return (
            <li key={item.label}>
              <span className="skill-tag">
                <LazySkillIcon iconKey={item.icon} />
                <span>{item.label}</span>
              </span>
            </li>
          );
        })}
      </ul>
    </article>
  );
}

export default SkillGroupCard;
