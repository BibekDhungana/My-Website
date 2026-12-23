import { skills } from "@/assets/data/data";
import Section from "@/components/section";

const Skills = () => (
  <Section id="skills" eyebrow="Skills" title="Tools of the trade">
    <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {skills.map((group) => (
        <li key={group.title} className="card p-5">
          <h3 className="font-semibold">{group.title}</h3>
          <ul className="mt-4 flex flex-wrap gap-2">
            {group.items.map((item) => (
              <li key={item} className="chip">
                {item}
              </li>
            ))}
          </ul>
        </li>
      ))}
    </ul>
  </Section>
);

export default Skills;
