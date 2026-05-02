export function ScreenTitle({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <div className="text-center mb-6">
      <h2 className="font-display font-bold tracking-[3px] text-[clamp(1.4rem,4vw,2.2rem)] bg-brand-grad bg-clip-text text-transparent">
        {title}
      </h2>
      {subtitle && (
        <p className="text-text-muted text-[0.78rem] mt-1 tracking-[1px]">{subtitle}</p>
      )}
    </div>
  );
}
