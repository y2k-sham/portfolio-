export default function Footer() {
  return (
    <footer className="px-6 md:px-10 pt-16 pb-8 border-t border-[var(--line-strong)]" data-testid="site-footer">
      <div className="flex items-end justify-between flex-wrap gap-8">
        <h3 className="text-white text-[22vw] md:text-[16vw] leading-[0.82] tracking-[-0.04em]">
          sham<span className="text-white/40">?</span>
        </h3>
      </div>
    </footer>
  );
}
