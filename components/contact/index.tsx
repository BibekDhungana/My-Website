import { Mail, Phone } from "lucide-react";
import { profile } from "@/assets/data/data";
import CopyButton from "@/components/copy-button";
import SocialLinks from "@/components/icons";

const Contact = () => (
  <section id="contact" aria-labelledby="contact-title" className="py-16 md:py-20">
    <div className="container-page">
      <div className="card relative overflow-hidden px-6 py-14 text-center">
        <div aria-hidden className="blueprint absolute inset-0" />
        <div className="relative">
          <p className="eyebrow">Contact</p>
          <h2
            id="contact-title"
            className="mt-2 text-3xl font-semibold tracking-tight md:text-4xl"
          >
            Let&apos;s work together
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-muted">
            I&apos;m always open to new opportunities and collaborations, whether
            research, supervision or engineering work.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a href={`mailto:${profile.email}`} className="btn btn-primary">
              <Mail className="h-4 w-4" aria-hidden />
              {profile.email}
            </a>
            <a
              href={`tel:${profile.phone.replace(/\s/g, "")}`}
              className="btn"
            >
              <Phone className="h-4 w-4" aria-hidden />
              {profile.phone}
            </a>
          </div>
          <div className="mt-4">
            <CopyButton text={profile.email} label="Copy email address" />
          </div>
          <div className="mt-8 flex justify-center">
            <SocialLinks />
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default Contact;
