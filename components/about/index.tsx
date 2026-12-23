import { Award } from "lucide-react";
import { about, profile, research } from "@/assets/data/data";
import Section from "@/components/section";

const About = () => (
  <Section id="about" eyebrow="About" title="From simulation to flight test">
    <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr]">
      <div className="space-y-4 text-lg leading-relaxed text-muted">
        {about.paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>

      <aside className="card h-fit divide-y divide-line">
        <div className="p-5">
          <h3 className="eyebrow">Now</h3>
          <p className="mt-2">{profile.position}</p>
          <p className="text-sm text-muted">{profile.location}</p>
        </div>
        <div className="p-5">
          <h3 className="eyebrow">Research interests</h3>
          <ul className="mt-3 flex flex-wrap gap-2">
            {research.interests.map((interest) => (
              <li key={interest} className="chip">
                {interest}
              </li>
            ))}
          </ul>
        </div>
        {about.achievements.map((achievement) => (
          <div key={achievement.title} className="flex gap-3 p-5">
            <Award className="h-6 w-6 shrink-0 text-signal" aria-hidden />
            <div>
              <h3 className="font-semibold">
                {achievement.title} ({achievement.year})
              </h3>
              <p className="mt-1 text-sm text-muted">{achievement.detail}</p>
            </div>
          </div>
        ))}
      </aside>
    </div>
  </Section>
);

export default About;
