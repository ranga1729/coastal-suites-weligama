export default function Footer() {
  return (
    <footer className="border-t border-(--border-hairline) bg-(--bg-subtle) px-5 py-10 text-(--text-secondary) md:px-8">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-2">
        <p className="font-serif text-xl text-(--text-primary)">Coastal Suites</p>
        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-(--text-muted)">
          Weligama, Sri Lanka
        </p>
      </div>
    </footer>
  );
}