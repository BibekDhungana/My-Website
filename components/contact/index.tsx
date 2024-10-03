import { Send } from "lucide-react";
import { Card, CardContent } from "../ui/card";
import { contact, contactLinks } from "@/assets/data/data";

const Contact = () => (
  <section id="contact" className="flex items-center py-16">
    <div className="container mx-auto px-4">
      <Card>
        <CardContent className="py-6">
          <h2 className="text-2xl font-bold mb-6 flex items-center">
            <Send className="mr-2 h-6 w-6 text-primary" />
            Contact
          </h2>
          <p className="text-gray-700 mb-4">
            I&apos;m always open to new opportunities and collaborations. Feel
            free to reach out to me for any inquiries or just to say hello!
          </p>
          {contact.map((item, index) => (
            <a
              href={item.link}
              target="_blank"
              className="text-gray-700 flex gap-2 items-center justify-start my-1"
              key={index}
            >
              <strong>{item.icon}</strong> {item.content}
            </a>
          ))}
          <div className="flex gap-5 items-center my-2">
            {contactLinks.map((item, index) => (
              <a
                href={item.content}
                target="_blank"
                className="text-gray-700 flex gap-2 items-center justify-start"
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
