interface ProviderBadgeProps {
  name: string;
  size?: 'sm' | 'md' | 'lg';
  accent?: 'electric' | 'aurora' | 'cyan' | 'neutral';
}

export default function ProviderBadge({
  name,
  size = 'md',
  accent = 'electric',
}: ProviderBadgeProps) {
  const abbr = name.slice(0, 2).toUpperCase();

  const sizeClass =
    size === 'lg'
      ? 'h-14 w-14 rounded-2xl text-base'
      : size === 'sm'
      ? 'h-9 w-9 rounded-xl text-xs'
      : 'h-11 w-11 rounded-xl text-sm';

  const bgClass =
    accent === 'electric'
      ? 'from-[#5271FF]/20 to-[#8B5CF6]/15 border-[#5271FF]/40 text-[var(--tone-electric-text)]'
      : accent === 'aurora'
      ? 'from-[#8B5CF6]/20 to-[#5271FF]/15 border-[#8B5CF6]/40 text-[var(--accent-aurora)]'
      : accent === 'cyan'
      ? 'from-[#20D9B5]/20 to-[#5271FF]/15 border-[#20D9B5]/40 text-[var(--accent-cyan)]'
      : 'from-slate-500/15 to-slate-600/10 border-[var(--border-subtle)] text-[var(--text-secondary)]';

  return (
    <div
      aria-label={`${name} 文字标识`}
      title={`${name}（待确认官方 Logo 授权，当前显示文字标识）`}
      className={`inline-flex shrink-0 items-center justify-center border bg-gradient-to-br font-mono-tech font-bold tracking-tight ${sizeClass} ${bgClass}`}
    >
      {abbr}
    </div>
  );
}
