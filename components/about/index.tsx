"use client";
import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Rocket } from "lucide-react";
import heroImage from "@/assets/img/heroImage.png";
import { about } from "@/assets/data/data";
const About = () => (
  <section id="about" className="flex items-center py-16">
    <div className="container mx-auto px-4">
      <Card className="bg-white/5 backdrop-blur-sm border-white/10 shadow-xl">
        <CardContent className="pt-6">
          <div className="flex flex-col md:flex-row gap-8">
            <div className="md:w-1/3">
              <div className="relative w-full h-full min-h-64 mx-auto rounded-lg overflow-hidden ring-1 ring-[hsl(200,80%,60%,0.3)]">
                <Image
                  src={heroImage}
                  alt="Bibek Dhungana"
                  layout="fill"
                  objectFit="cover"
                />
              </div>
            </div>
            <div className="md:w-2/3">
              <h2 className="text-2xl font-bold mb-4 flex items-center text-white">
                <Rocket className="mr-2 h-6 w-6 text-[hsl(200,80%,60%)]" />
                About Me
              </h2>
              <p className="text-[hsl(210,30%,75%)] leading-relaxed mb-4">
                {about.description}
              </p>
              <p className="text-[hsl(210,30%,75%)] mb-4">
                <strong className="text-white">Research Interests:</strong>
                {about.researchInterests.map((interest, index) => (
                  <Badge variant="secondary" key={index} className="mx-1 bg-[hsl(213,80%,45%,0.2)] text-[hsl(200,80%,60%)] border border-[hsl(200,80%,60%,0.3)]">
                    {interest}
                  </Badge>
                ))}
              </p>
              <p className="text-[hsl(210,30%,75%)] my-4">
                {about.achievements.map((grant, index) => (
                  <Badge variant="secondary" key={index} className="text-sm bg-[hsl(45,90%,55%,0.1)] text-[hsl(45,90%,70%)] border border-[hsl(45,90%,55%,0.3)]">
                    {grant}
                  </Badge>
                ))}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  </section>
);

export default About;
