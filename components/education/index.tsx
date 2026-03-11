import { CardContent, Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { GraduationCap } from "lucide-react";
import { education } from "@/assets/data/data";
import Link from "next/link";
const Education = () => (
  <section id="education" className="flex items-center py-16">
    <div className="container mx-auto px-4">
      <Card className="bg-white/5 backdrop-blur-sm border-white/10 shadow-xl">
        <CardContent className="py-6">
          <h2 className="text-2xl font-bold mb-6 flex items-center text-white">
            <GraduationCap className="mr-2 h-6 w-6 text-[hsl(200,80%,60%)]" />
            Education
          </h2>
          <div className="space-y-6">
            {education.map((item, index) => (
              <div key={index} className="border-l-2 border-[hsl(200,80%,60%,0.3)] pl-4">
                <h3 className="text-xl font-semibold text-white">{item.title}</h3>
                <p className="text-[hsl(210,30%,65%)]">
                  {item.university}, {item.graduatedOn}
                </p>
                <p>
                  {item.dissertation ? (
                    <Link
                      href={item?.dissertationLink}
                      target="_blank"
                      className="text-[hsl(200,80%,60%)] hover:text-[hsl(200,80%,70%)] transition-colors"
                    >
                      Dissertation: {item?.dissertation}
                    </Link>
                  ) : (
                    ""
                  )}
                </p>
                <Badge className="mt-2 bg-[hsl(213,80%,45%,0.2)] text-[hsl(200,80%,60%)] border border-[hsl(200,80%,60%,0.3)]" variant="secondary">
                  Grade: {item.grade}
                </Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  </section>
);
export default Education;
