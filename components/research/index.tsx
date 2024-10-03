import { research } from "@/assets/data/data";
import { Card, CardContent } from "@/components/ui/card";
import { Rocket } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../ui/accordion";
const Research = () => (
  <section id="research" className="flex items-center py-16">
    <div className="container mx-auto px-4">
      <Card>
        <CardContent className="pt-6">
          <h2 className="text-2xl font-bold mb-6 flex items-center">
            <Rocket className="mr-2 h-6 w-6 text-primary" />
            Research Experiences
          </h2>
          {research.map((exp, index) => (
            <div className="space-y-6  py-2 text-start" key={index}>
              <Accordion type="single" collapsible>
                <AccordionItem value="item-1">
                  <AccordionTrigger>
                    <h3 className="text-xl font-semibold text-start">
                      {exp.title}
                    </h3>
                  </AccordionTrigger>
                  <AccordionContent>
                    <ul className="list-disc list-inside text-gray-700 mt-2 space-y-1">
                      {exp.description.map((desc, index) => (
                        <li className="text-gray-600" key={"desc-" + index}>
                          {desc}
                        </li>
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

export default Research;
