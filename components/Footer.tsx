import { site } from "@/content/site";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line bg-cream">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <p>
          © {year} {site.profile.displayName}. Math &amp; Additional Mathematics home tutor.
        </p>
        <p>{site.profile.location}</p>
      </div>
    </footer>
  );
}
