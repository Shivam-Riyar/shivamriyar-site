import Reveal from "./Reveal";

export default function Section({
  id,
  label,
  title,
  children,
}: {
  id: string;
  label: string;
  title?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="mx-auto max-w-content scroll-mt-16 px-5 py-16 sm:py-20">
      <Reveal>
        <div className="flex items-center gap-4">
          <span className="eyebrow whitespace-nowrap">// {label}</span>
          <span className="rule" />
        </div>
        {title && (
          <h2 className="mt-5 font-mono text-2xl font-medium tracking-tight text-text sm:text-3xl">
            {title}
          </h2>
        )}
      </Reveal>
      <div className="mt-8">{children}</div>
    </section>
  );
}
