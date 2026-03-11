import { FileText } from "lucide-react";
import { Card, CardContent } from "../ui/card";
import { publications } from "@/assets/data/data";
import Link from "next/link";

const Publications = () => (
  <section id="publications" className="flex items-center py-16">
    <div className="container mx-auto px-4">
      <Card className="bg-white/5 backdrop-blur-sm border-white/10 shadow-xl">
        <CardContent className="pt-6">
          <h2 className="text-2xl font-bold mb-6 flex items-center text-white">
            <FileText className="mr-2 h-6 w-6 text-[hsl(200,80%,60%)]" />
            Publications
          </h2>

          {publications.map((item, index) => (
            <Link
              href={item.link}
              target="_blank"
              key={index}
              className="block hover:bg-white/5 rounded-lg transition-colors p-2 -mx-2"
            >
              <div className="py-2">
                <p className="font-semibold text-white">{item.title}</p>
                <p className="text-sm text-[hsl(210,30%,65%)]">
                  {item.journal} ({item.year})
                </p>
              </div>
              {index !== publications.length - 1 && <hr className="border-white/10" />}
            </Link>
          ))}
        </CardContent>
      </Card>
    </div>
  </section>
);

export default Publications;
