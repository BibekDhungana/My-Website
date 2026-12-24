import { education } from "@/assets/data/data";
import Section from "@/components/section";

const Education = () => (
  <Section id="education" eyebrow="Education" title="Academic background">
    <ul className="grid gap-5 md:grid-cols-2">
      {education.map((item) => (
        <li key={item.title} className="card p-6">
          <p className="font-mono text-xs text-muted">{item.date}</p>
          <h3 className="mt-2 text-lg font-semibold">{item.title}</h3>
          <p className="text-muted">{item.institution}</p>
          {item.dissertation && (
            <p className="mt-3 text-sm">
              <span className="text-muted">Dissertation: </span>
              {item.dissertationLink ? (
                <a
                  href={item.dissertationLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-link"
                >
                  {item.dissertation}
                </a>
              ) : (
                item.dissertation
              )}
            </p>
          )}
          {/* <p className="mt-3 text-sm text-muted">{item.grade}</p> */}
        </li>
      ))}
    </ul>
  </Section>
);

export default Education;
