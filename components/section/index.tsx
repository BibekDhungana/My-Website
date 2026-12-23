const Section = ({
  id,
  eyebrow,
  title,
  intro,
  action,
  children,
}: {
  id: string;
  eyebrow: string;
  title: string;
  intro?: string;
  action?: React.ReactNode;
  children: React.ReactNode;
}) => (
  <section id={id} aria-labelledby={`${id}-title`} className="py-12 md:py-20">
    <div className="container-page">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div className="max-w-2xl">
          <p className="eyebrow">{eyebrow}</p>
          <h2
            id={`${id}-title`}
            className="mt-2 text-3xl font-semibold tracking-tight md:text-4xl"
          >
            {title}
          </h2>
          {intro && <p className="mt-3 text-muted">{intro}</p>}
        </div>
        {action}
      </div>
      {children}
    </div>
  </section>
);

export default Section;
