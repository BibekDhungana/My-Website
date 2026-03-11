import { CardContent, Card } from "@/components/ui/card";
import { Code } from "lucide-react";
import { skills } from "@/assets/data/data";
import { Badge } from "../ui/badge";
const Skills = () => (
  <section id="skills" className="flex items-center py-16">
    <div className="container mx-auto px-4">
      <Card className="bg-white/5 backdrop-blur-sm border-white/10 shadow-xl">
        <CardContent className="py-6">
          <h2 className="text-2xl font-bold mb-6 flex items-center text-white">
            <Code className="mr-2 h-6 w-6 text-[hsl(200,80%,60%)]" />
            Skills & Expertise
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {skills.map((item, index) => (
              <div key={index}>
                <h3 className="text-xl font-semibold mb-2 text-[hsl(200,80%,60%)]">
                  {item.title}
                </h3>
                {item.skills.map((skill, index) => (
                  <Badge className="mt-2 mx-1 bg-[hsl(213,80%,45%,0.15)] text-[hsl(210,30%,80%)] border border-white/10 hover:border-[hsl(200,80%,60%,0.3)] transition-colors" variant="secondary" key={index}>
                    {skill}
                  </Badge>
                ))}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  </section>
);

export default Skills;
