import { site } from "@/content/data";
import ThemeToggle from "./ThemeToggle";
import ReadingProgress from "./ReadingProgress";

export default function StatusBar({ progress = false }: { progress?: boolean }) {
  return (
    <div className="relative sticky top-0 z-50 border-b border-line bg-ink/85 backdrop-blur">
      <div className="mx-auto flex max-w-content items-center gap-3 px-5 py-2 font-mono text-[11px] sm:text-xs">
        <span className="flex items-center gap-2 text-muted">
          {site.available ? (
            <span className="radar-dot" aria-hidden />
          ) : (
            <span className="inline-block h-2 w-2 rounded-full bg-faint" aria-hidden />
          )}
          <span className="text-text">{site.domain}</span>
        </span>
        <span className="hidden text-faint sm:inline">·</span>
        <span className="hidden text-muted sm:inline">
          {site.role.toUpperCase()}
        </span>
        <span className="ml-auto flex items-center gap-3 text-muted">
          <span className="hidden md:inline">{site.location}</span>
          {site.available && (
            <span className="hidden text-faint md:inline">·</span>
          )}
          {site.available && (
            <span className="text-signal">open to opportunities</span>
          )}
          <ThemeToggle />
        </span>
      </div>
      {progress && <ReadingProgress />}
    </div>
  );
}
