import { Briefcase } from "lucide-react";
import { Card, CardContent } from "../ui/card";
import { experience } from "@/assets/data/data";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../ui/accordion";
import Image from "next/image";

const Experience = () => (
  <section id="experience" className="flex items-center py-16">
    <div className="container mx-auto px-4">
      <Card className="bg-white/5 backdrop-blur-sm border-white/10 shadow-xl">
        <CardContent className="py-6">
          <h2 className="text-2xl font-bold mb-6 flex items-center text-white">
            <Briefcase className="mr-2 h-6 w-6 text-[hsl(200,80%,60%)]" />
            Professional Experience
          </h2>
          {experience.map((exp, index) => (
            <div className="space-y-6 py-2 text-start" key={index}>
              <Accordion type="single" collapsible>
                <AccordionItem value="item-1" className="border-white/10">
                  <AccordionTrigger className="hover:no-underline">
                    <div className="flex gap-2">
                      <Image
                        src={exp?.logo}
                        alt={exp.company}
                        className="object-contain w-16 rounded"
                      />
                      <div>
                        <h3 className="text-xl font-semibold text-start text-white">
                          {exp.title}
                        </h3>
                        <p className="text-[hsl(210,30%,65%)]">
                          {exp.company} ({exp.date})
                        </p>
                      </div>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent>
                    <ul className="list-disc list-inside text-[hsl(210,30%,75%)] mt-2 space-y-1">
                      {exp.roles.map((role, index) => (
                        <li key={index}>{role}</li>
                      ))}
                    </ul>
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  </section>
);
export default Experience;
