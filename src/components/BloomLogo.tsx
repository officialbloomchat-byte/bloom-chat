import Image from "next/image";

export function BloomLogo({
  className = "h-9 w-9",
  priority = false,
}: {
  className?: string;
  priority?: boolean;
}) {
  return (
    <Image
      src="/images/bloom-logo.png"
      alt="Bloom Chat logo"
      width={96}
      height={96}
      priority={priority}
      className={`object-contain select-none ${className}`}
    />
  );
}

export function BloomWordmark({
  light = false,
  compact = false,
  iconClassName,
}: {
  light?: boolean;
  compact?: boolean;
  iconClassName?: string;
}) {
  return (
    <span className="inline-flex items-center gap-2">
      <BloomLogo
        priority={!compact}
        className={iconClassName ?? (compact ? "h-7 w-7" : "h-9 w-9")}
      />
      <span
        className={`font-black tracking-[-0.04em] leading-none ${
          compact ? "text-[21px]" : "text-[25px]"
        } ${light ? "text-white" : "text-[#2A0B17]"}`}
      >
        bloom
      </span>
    </span>
  );
}
