export function BrowserBar({ url }: { url: string }) {
  return (
    <div className="hidden md:flex bg-bg-surface px-4 py-2.5 items-center gap-3 border-b border-border-default">
      <div className="flex gap-1.5">
        <div className="w-2.5 h-2.5 rounded-full bg-brand-red" />
        <div className="w-2.5 h-2.5 rounded-full bg-brand-yellow" />
        <div className="w-2.5 h-2.5 rounded-full bg-brand-green" />
      </div>
      <div className="flex-1 bg-border-default rounded px-3 py-1 text-[0.72rem] text-text-muted font-mono">
        {url}
      </div>
    </div>
  );
}
