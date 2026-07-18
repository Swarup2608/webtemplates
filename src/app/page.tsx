import Link from "next/link";
import { readdir } from "node:fs/promises";
import path from "node:path";

type RouteLink = { href: string; label: string };

async function collectRoutes(dir: string, segments: string[] = []) {
  const entries = await readdir(dir, { withFileTypes: true });
  const routes: string[] = [];

  for (const entry of entries) {
    if (entry.name.startsWith(".")) continue;

    const fullPath = path.join(dir, entry.name);

    if (entry.isDirectory()) {
      if (entry.name === "api") continue;
      const childRoutes = await collectRoutes(fullPath, [
        ...segments,
        entry.name,
      ]);
      routes.push(...childRoutes);
    }

    if (entry.isFile() && entry.name === "page.tsx") {
      const cleanedSegments = segments.filter(
        (segment) => !segment.startsWith("(") && !segment.startsWith("@"),
      );
      const route = cleanedSegments.length
        ? `/${cleanedSegments.join("/")}`
        : "/";
      routes.push(route);
    }
  }

  return routes;
}

function toLabel(href: string) {
  if (href === "/") return "Home";

  return href
    .split("/")
    .filter(Boolean)
    .map((segment) => segment.replace(/-/g, " "))
    .map((segment) => segment.charAt(0).toUpperCase() + segment.slice(1))
    .join(" ");
}

async function getPages(): Promise<RouteLink[]> {
  const appDir = path.join(process.cwd(), "src", "app");
  const allRoutes = await collectRoutes(appDir);
  const hiddenRoutes = new Set(["/", "/login", "/all-pages"]);

  const uniqueRoutes = [...new Set(allRoutes)].sort((a, b) => {
    if (a === "/") return -1;
    if (b === "/") return 1;
    return a.localeCompare(b);
  });

  return uniqueRoutes
    .filter((href) => !hiddenRoutes.has(href))
    .map((href) => ({ href, label: toLabel(href) }));
}

export default async function AllPages() {
  const pages = await getPages();

  return (
    <main className="mx-auto min-h-screen w-full max-w-[1100px] px-6 py-12 text-[var(--lb-text)] md:px-10">
      <header className="mb-10">
        <p className="mb-3 inline-flex rounded-full border border-[var(--lb-border)] bg-[var(--lb-surface)] px-3 py-1 text-xs font-semibold tracking-[0.08em] text-[var(--lb-text-muted)] uppercase">
          Project Route Directory
        </p>
        <h1 className="font-[var(--font-display)] text-4xl font-bold md:text-5xl">
          All Pages
        </h1>
        <p className="mt-3 max-w-2xl text-sm text-[var(--lb-text-muted)] md:text-base">
          Dynamic navigation page that auto-lists every route page in this
          project.
        </p>
      </header>

      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {pages.map((page) => (
          <Link
            key={page.href}
            href={page.href}
            className="group rounded-2xl border border-[var(--lb-border)] bg-[var(--lb-surface)] p-5 shadow-[var(--lb-shadow)] transition-transform duration-200 hover:-translate-y-0.5"
          >
            <div className="text-lg font-semibold">{page.label}</div>
            <div className="mt-2 text-sm text-[var(--lb-text-muted)] group-hover:text-[var(--lb-text)]">
              {page.href}
            </div>
          </Link>
        ))}
      </section>
    </main>
  );
}
