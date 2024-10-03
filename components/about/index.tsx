"use client";
import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Rocket } from "lucide-react";
import heroImage from "@/assets/img/heroImage.png";
import { about } from "@/assets/data/data";
const About = () => (
  <section id="about" className=" flex items-center py-16">
    <div className="container mx-auto px-4">
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col md:flex-row gap-8">
            <div className="md:w-1/3">
              <div className="relative w-full h-full min-h-64 mx-auto rounded-lg overflow-hidden ring-[0.5px] ring-primary">
                <Image
                  src={heroImage}
                  alt="Bibek Dhungana"
                  layout="fill"
                  objectFit="cover"
                />
              </div>
            </div>
            <div className="md:w-2/3">
              <h2 className="text-2xl font-bold mb-4 flex items-center">
                <Rocket className="mr-2 h-6 w-6 text-primary" />
                About Me
              </h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                {about.description}
              </p>
              <p className="text-gray-700 mb-4">
                <strong>Research Interests:</strong>
                {about.researchInterests.map((interest, index) => (
                  <Badge variant="secondary" key={index} className="mx-1">
                    {interest}
                  </Badge>
                ))}
              </p>
              <p className="text-gray-700 my-4">
                {about.achievements.map((grant, index) => (
                  <Badge variant="secondary" key={index} className="text-sm">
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
