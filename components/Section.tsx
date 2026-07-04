import MotionReveal from "./MotionReveal";

export default function Section({
  id,
  num,
  label,
  title,
  children,
}: {
  id: string;
  num: string;
  label: string;
  title?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="mx-auto max-w-content scroll-mt-16 px-5 py-16 sm:py-20">
      <MotionReveal>
        <div className="flex items-baseline gap-3">
          <span className="font-mono text-lg font-semibold text-signal sm:text-xl">
            {num}
          </span>
          <span className="eyebrow whitespace-nowrap">{label}</span>
          <span className="rule self-center" />
        </div>
        {title && (
          <h2 className="mt-5 font-sans text-2xl font-bold tracking-tight text-text sm:text-3xl">
            {title}
          </h2>
        )}
      </MotionReveal>
      <div className="mt-8">{children}</div>
    </section>
  );
}
