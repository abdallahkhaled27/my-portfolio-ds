export function SectionHeading({ eyebrow, title, description }: { eyebrow: string; title: string; description?: string }) {
  return <div className="max-w-2xl"><p className="eyebrow">{eyebrow}</p><h2 className="mt-4 text-[1.85rem] font-medium leading-[1.12] tracking-[-.04em] text-white sm:text-5xl sm:leading-tight sm:tracking-[-.045em]">{title}</h2>{description && <p className="mt-4 max-w-xl text-[.95rem] leading-7 text-slate-400 sm:mt-5 sm:text-base">{description}</p>}</div>;
}
