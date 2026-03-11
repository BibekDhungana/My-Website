import { Send } from "lucide-react";
import { Card, CardContent } from "../ui/card";
import { contact, contactLinks } from "@/assets/data/data";

const Contact = () => (
  <section id="contact" className="flex items-center py-16">
    <div className="container mx-auto px-4">
      <Card className="bg-white/5 backdrop-blur-sm border-white/10 shadow-xl">
        <CardContent className="py-6">
          <h2 className="text-2xl font-bold mb-6 flex items-center text-white">
            <Send className="mr-2 h-6 w-6 text-[hsl(200,80%,60%)]" />
            Contact
          </h2>
          <p className="text-[hsl(210,30%,75%)] mb-4">
            I&apos;m always open to new opportunities and collaborations. Feel
            free to reach out to me for any inquiries or just to say hello!
          </p>
          {contact.map((item, index) => (
            <a
              href={item.link}
              target="_blank"
              className="text-[hsl(210,30%,75%)] flex gap-2 items-center justify-start my-2 hover:text-[hsl(200,80%,60%)] transition-colors"
              key={index}
            >
              <strong className="text-[hsl(200,80%,60%)]">{item.icon}</strong> {item.content}
            </a>
          ))}
          <div className="flex gap-5 items-center my-4 pt-4 border-t border-white/10">
            {contactLinks.map((item, index) => (
              <a
                href={item.content}
                target="_blank"
                className="text-[hsl(210,30%,75%)] flex gap-2 items-center justify-start hover:text-[hsl(200,80%,60%)] transition-colors hover:scale-110 transform"
                key={index}
              >
                <strong>{item.icon}</strong>
              </a>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  </section>
);

export default Contact;
