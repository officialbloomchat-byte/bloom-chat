import Image from "next/image";

interface ChipProps {
  image: string;
  title: string;
  subtitle: string;
  shape?: "circle" | "landscape";
  className?: string;
}

export function Chip({
  image,
  title,
  subtitle,
  shape = "circle",
  className = "",
}: ChipProps) {
  return (
    <div
      className={`inline-flex items-center gap-3 rounded-full border border-wine-200/80 bg-white px-3.5 py-2 shadow-[0_20px_60px_rgba(27,18,24,0.08)] transition-transform duration-300 hover:-translate-y-1 dark:border-wine-400/25 dark:bg-[#260A14] ${className}`}
    >
      <div
        className={`relative shrink-0 overflow-hidden ring-1 ring-wine-200 ${
          shape === "landscape" ? "h-10 w-14 rounded-xl" : "h-10 w-10 rounded-full"
        }`}
      >
        <Image
          src={image}
          alt={title}
          fill
          sizes="60px"
          className="object-cover"
        />
      </div>
      <div className="pr-1 leading-tight">
        <p className="whitespace-nowrap text-xs font-bold text-ink dark:text-white sm:text-sm">
          {title}
        </p>
        <p className="whitespace-nowrap text-[11px] font-medium text-wine-300 dark:text-wine-300">
          {subtitle}
        </p>
      </div>
    </div>
  );
}
