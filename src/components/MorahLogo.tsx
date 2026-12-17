import Image from "next/image";

export function MorahLogo({
  size = 44,
  showWordmark = false,
  priority = false,
  className = "",
}: {
  size?: number;
  showWordmark?: boolean;
  priority?: boolean;
  className?: string;
}) {
  const width = Math.round(size * 2.6);

  return (
    <span
      className={`inline-flex items-center gap-2.5 select-none shrink-0 ${className}`}
    >
      <Image
        src="/images/morah-logo.png"
        alt="Morah Escrow Marketplace logo"
        width={width}
        height={size}
        style={{ width, height: size }}
        className="rounded-lg object-contain shrink-0"
        priority={priority}
      />
      {showWordmark && (
        <span className="sr-only">Morah Escrow Marketplace</span>
      )}
    </span>
  );
}
