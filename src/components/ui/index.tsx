import type { LucideIcon } from 'lucide-react';
import type { ButtonHTMLAttributes, ReactNode } from 'react';

export const Card = ({ children, className = '' }: { children: ReactNode; className?: string }) => (
  <section className={`rounded-2xl border border-accent/15 bg-surface/90 p-5 shadow-lg shadow-black/10 ${className}`}>{children}</section>
);

const styles = {
  primary: 'bg-accent text-bg',
  secondary: 'border border-accent/30 text-ink',
  danger: 'bg-danger text-[#080D1A]',
};
export const Button = ({ variant = 'primary', className = '', ...p }:
  ButtonHTMLAttributes<HTMLButtonElement> & { variant?: keyof typeof styles }) => (
  <button type="button" {...p} className={`min-h-11 rounded-xl px-4 font-bold transition active:scale-95 disabled:opacity-40 ${styles[variant]} ${className}`} />
);

export const EmptyState = ({ icon: Icon, title, text }: { icon: LucideIcon; title: string; text: string }) => (
  <Card className="flex gap-4">
    <Icon aria-hidden className="shrink-0 text-accent" />
    <div><h2 className="font-bold">{title}</h2><p className="mt-1 text-sm text-muted">{text}</p></div>
  </Card>
);
