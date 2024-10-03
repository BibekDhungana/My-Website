import { FileText } from "lucide-react";
import { Card, CardContent } from "../ui/card";
import { publications } from "@/assets/data/data";
import Link from "next/link";

const Publications = () => (
  <section id="publications" className="flex items-center py-16">
    <div className="container mx-auto px-4">
      <Card>
        <CardContent className="pt-6">
          <h2 className="text-2xl font-bold mb-6 flex items-center">
            <FileText className="mr-2 h-6 w-6 text-primary" />
            Publications
          </h2>

          {publications.map((item, index) => (
            <Link
              href={item.link}
              target="_blank"
              key={index}
              className="text-gray-700 space-y-5 "
            >
              <div className="py-2">
                <p className="font-semibold">{item.title}</p>
                <p className="text-sm text-gray-600">
                  {item.journal} ({item.year})
                </p>
              </div>
              {index !== publications.length - 1 && <hr />}
            </Link>
          ))}
        </CardContent>
      </Card>
    </div>
  </section>
);

export default Publications;
