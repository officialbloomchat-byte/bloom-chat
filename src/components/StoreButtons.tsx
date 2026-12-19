export function StoreButtons({
  size = "sm",
  layout = "row",
  darkSurface = false,
}: {
  size?: "sm" | "md";
  layout?: "row" | "col";
  darkSurface?: boolean;
}) {
  const heightClass = size === "md" ? "h-11 px-4" : "h-10 px-3.5";
  const pillStyle = darkSurface
    ? "border-white/15 bg-white/10 text-white hover:bg-white/15"
    : "border-wine-200 bg-white text-ink shadow-xs hover:border-wine-400 dark:border-wine-400/25 dark:bg-[#260A14] dark:text-white";

  return (
    <div
      className={`flex flex-wrap items-center justify-center gap-3 ${
        layout === "col" ? "flex-col items-stretch" : "flex-row"
      }`}
    >
      <div
        className={`relative inline-flex items-center gap-2.5 rounded-full border transition ${heightClass} ${pillStyle}`}
      >
        <svg
          viewBox="0 0 24 24"
          className="h-4 w-4 shrink-0 fill-current"
          aria-hidden="true"
        >
          <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11Z" />
        </svg>
        <div className="text-left leading-none">
          <span className="block text-[9px] opacity-70">App Store</span>
          <span className="text-xs font-semibold">iOS App</span>
        </div>
        <span className="ml-1 rounded-full bg-wine-100 px-2 py-0.5 text-[9px] font-semibold uppercase tracking-wide text-wine-600 dark:bg-wine-900 dark:text-wine-200">
          Coming soon
        </span>
      </div>

      <div
        className={`relative inline-flex items-center gap-2.5 rounded-full border transition ${heightClass} ${pillStyle}`}
      >
        <svg
          viewBox="0 0 24 24"
          className="h-4 w-4 shrink-0 fill-current"
          aria-hidden="true"
        >
          <path d="M3.61 1.814L13.793 12 3.61 22.186a1.48 1.48 0 0 1-.46-1.08V2.894c0-.42.17-.804.46-1.08Zm1.404-.694 11.41 6.494-2.55 2.55L5.014 1.12Zm12.46 7.092 2.95 1.678c.84.478.84 1.742 0 2.22l-2.95 1.678-2.79-2.788 2.79-2.788ZM5.014 22.88l8.86-9.044 2.55 2.55-11.41 6.494Z" />
        </svg>
        <div className="text-left leading-none">
          <span className="block text-[9px] opacity-70">Google Play</span>
          <span className="text-xs font-semibold">Android</span>
        </div>
        <span className="ml-1 rounded-full bg-wine-100 px-2 py-0.5 text-[9px] font-semibold uppercase tracking-wide text-wine-600 dark:bg-wine-900 dark:text-wine-200">
          Coming soon
        </span>
      </div>
    </div>
  );
}
