interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  highlight?: string;
  description?: string;
  align?: "left" | "center";
}

export function SectionHeader({
  eyebrow,
  title,
  highlight,
  description,
  align = "left",
}: SectionHeaderProps) {
  const isCenter = align === "center";

  return (
    <div className={`mb-8 sm:mb-10 ${isCenter ? "text-center max-w-3xl mx-auto" : "max-w-3xl"}`}>
      <div
        className={`inline-flex items-center gap-2.5 font-mono text-xs sm:text-[13px] font-medium uppercase tracking-[0.2em] text-emerald-600 dark:text-emerald-400 mb-3 ${
          isCenter ? "justify-center" : ""
        }`}
      >
        <span className="h-[1.5px] w-7 bg-gradient-to-r from-emerald-500 to-sky-400 rounded-full" />
        <span>{eyebrow}</span>
      </div>
      <h2 className="font-display text-[1.95rem] sm:text-4xl lg:text-[2.75rem] font-extrabold tracking-[-0.03em] text-slate-900 dark:text-white leading-[1.12] text-balance">
        {title} {highlight && <span className="text-gradient-emerald">{highlight}</span>}
      </h2>
      {description && (
        <p className="mt-4 text-[15px] sm:text-base lg:text-[17px] text-slate-600 dark:text-slate-400 leading-[1.75]">
          {description}
        </p>
      )}
    </div>
  );
}
