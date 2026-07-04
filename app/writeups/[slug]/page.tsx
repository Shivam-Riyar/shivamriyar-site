import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { MDXRemote } from "next-mdx-remote/rsc";
import StatusBar from "@/components/StatusBar";
import Footer from "@/components/Footer";
import { getWriteupBySlug, getWriteupSlugs } from "@/lib/writeups";

export function generateStaticParams() {
  return getWriteupSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const writeup = getWriteupBySlug(slug);
  if (!writeup) return { title: "Not found" };
  return {
    title: `${writeup.meta.title} — Shivam Riyar`,
    description: writeup.meta.summary,
  };
}

export default async function WriteupPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const writeup = getWriteupBySlug(slug);
  if (!writeup) notFound();

  const { meta, content } = writeup;

  return (
    <>
      <StatusBar progress />
      <main className="mx-auto max-w-3xl px-5 py-16 sm:py-20">
        <Link
          href="/writeups"
          className="font-mono text-xs text-muted underline underline-offset-4 hover:text-signal"
        >
          ← all writeups
        </Link>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <span className="font-mono text-xs text-faint">{meta.date}</span>
          {meta.platform && (
            <span className="rounded border border-line px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-muted">
              {meta.platform}
            </span>
          )}
          {meta.difficulty && (
            <span className="font-mono text-[11px] text-signal">{meta.difficulty}</span>
          )}
        </div>

        <h1 className="mt-4 font-mono text-3xl font-medium leading-tight tracking-tight text-text">
          {meta.title}
        </h1>
        {meta.summary && (
          <p className="mt-3 leading-relaxed text-muted">{meta.summary}</p>
        )}

        {meta.tags?.length > 0 && (
          <ul className="mt-4 flex flex-wrap gap-1.5">
            {meta.tags.map((t) => (
              <li
                key={t}
                className="rounded border border-line px-2 py-0.5 font-mono text-[11px] text-muted"
              >
                #{t}
              </li>
            ))}
          </ul>
        )}

        <div className="mt-8 h-px w-full bg-line" />

        <article className="prose-writeup mt-8">
          <MDXRemote source={content} />
        </article>
      </main>
      <Footer />
    </>
  );
}
