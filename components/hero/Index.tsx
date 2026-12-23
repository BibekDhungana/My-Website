import Image from "next/image";
import Link from "next/link";
import { ArrowRight, FileText } from "lucide-react";
import heroImage from "@/assets/img/heroImage.jpg";
import { papers, profile } from "@/assets/data/data";
import SocialLinks from "@/components/icons";

const stats = [
  { value: String(papers.length), label: "Publications" },
  { value: String(profile.uavsBuilt), label: "UAVs designed & built" },
  { value: "NRs 80k", label: "NDRRMA research grant" },
];

const Hero = () => (
  <section className="relative overflow-hidden border-b border-line">
    <div aria-hidden className="blueprint absolute inset-0" />
    <div
      aria-hidden
      className="absolute -top-40 right-0 h-[32rem] w-[32rem] rounded-full bg-accent/10 blur-3xl"
    />

    <div className="container-page relative grid items-center gap-12 py-14 md:grid-cols-[1.25fr_0.75fr] md:py-24">
      <div>
        <p className="eyebrow">{profile.role}</p>
        <h1 className="mt-4 text-5xl font-semibold tracking-tight md:text-6xl lg:text-7xl">
          {profile.name}
        </h1>
        <p className="mt-3 text-muted">{profile.position}</p>
        <p className="mt-6 max-w-xl text-lg leading-relaxed md:text-xl">
          {profile.tagline}
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <Link href="/research" className="btn btn-primary">
            Explore my research
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
          <Link href="/cv" className="btn">
            <FileText className="h-4 w-4" aria-hidden />
            Résumé
          </Link>
          <SocialLinks />
        </div>

        <dl className="mt-10 grid max-w-xl grid-cols-3 gap-4 border-t border-line pt-6">
          {stats.map(({ value, label }) => (
            <div key={label} className="flex flex-col-reverse justify-end gap-1">
              <dt className="text-xs text-muted sm:text-sm">{label}</dt>
              <dd className="font-mono text-2xl font-semibold text-accent">
                {value}
              </dd>
            </div>
          ))}
        </dl>
      </div>

      <figure className="relative mx-auto w-full max-w-48 max-md:order-first md:max-w-sm">
        <div
          aria-hidden
          className="absolute -inset-3 border border-accent/40 [mask-image:linear-gradient(135deg,black_20%,transparent_35%,transparent_65%,black_80%)]"
        />
        <Image
          src={heroImage}
          alt={`Portrait of ${profile.name}`}
          priority
          placeholder="blur"
          sizes="(min-width: 768px) 384px, 192px"
          className="aspect-[4/5] w-full rounded-lg object-cover"
        />
        <figcaption className="mt-5 flex justify-between gap-3 font-mono text-xs text-muted max-md:hidden">
          <span>{profile.location}</span>
          <span>27.72° N, 85.32° E</span>
        </figcaption>
      </figure>
    </div>
  </section>
);

export default Hero;
