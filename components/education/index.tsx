import { CardContent, Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { GraduationCap } from "lucide-react";
import { education } from "@/assets/data/data";
import Link from "next/link";
const Education = () => (
  <section id="education" className="flex items-center py-16">
    <div className="container mx-auto px-4">
      <Card>
        <CardContent className="py-6">
          <h2 className="text-2xl font-bold mb-6 flex items-center">
            <GraduationCap className="mr-2 h-6 w-6 text-primary" />
            Education
          </h2>
          <div className="space-y-6">
            {education.map((item, index) => (
              <div key={index}>
                <h3 className="text-xl font-semibold">{item.title}</h3>
                <p className="text-gray-600">
                  {item.university}, {item.graduatedOn}
                </p>
                <p>
                  {item.dissertation ? (
                    <Link
                      href={item?.dissertationLink}
                      target="_blank"
                      className="text-gray-700 mt-2"
                    >
                      Dissertation: {item?.dissertation}
                    </Link>
                  ) : (
                    ""
                  )}
                </p>
                <Badge className="mt-2" variant="secondary">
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
