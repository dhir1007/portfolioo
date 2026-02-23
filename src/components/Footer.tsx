export default function Footer() {
  return (
    <footer className="py-12 px-8 md:px-16 lg:px-20 border-t border-[var(--color-border)]">
      <div className="w-full max-w-[1400px] mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <span className="font-display text-base text-[var(--color-text-2)]">
          dk<span className="gradient-text">.</span>
        </span>
        <div className="flex items-center gap-8">
          {[
            { label: "GitHub", href: "https://github.com/dhir1007" },
            { label: "LinkedIn", href: "https://linkedin.com/in/dhirkatre" },
            { label: "Email", href: "mailto:dhirkatre@gmail.com" },
          ].map((l) => (
            <a key={l.label} href={l.href} target={l.href.startsWith("mailto") ? undefined : "_blank"} rel="noopener noreferrer" className="text-sm text-[var(--color-text-3)] hover:text-[var(--color-text-2)] transition-colors">{l.label}</a>
          ))}
        </div>
        <p className="text-sm text-[var(--color-text-3)]">&copy; {new Date().getFullYear()} Dhir Katre</p>
      </div>
    </footer>
  );
}
