import { CardContent, Card } from "@/components/ui/card";
import { Code } from "lucide-react";
import { skills } from "@/assets/data/data";
import { Badge } from "../ui/badge";
const Skills = () => (
  <section id="skills" className="flex items-center py-16">
    <div className="container mx-auto px-4">
      <Card>
        <CardContent className="py-6">
          <h2 className="text-2xl font-bold mb-6 flex items-center">
            <Code className="mr-2 h-6 w-6 text-primary" />
            Skills & Expertise
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {skills.map((item, index) => (
              <div key={index}>
                <h3 className="text-xl font-semibold mb-2 text-primary">
                  {item.title}
                </h3>
                {item.skills.map((skill, index) => (
                  <Badge className="mt-2 mx-1" variant="secondary" key={index}>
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
