import Image from "next/image";

export function MorahLogo({
  size = 60,
  showWordmark = false,
  priority = false,
  className = "",
}: {
  size?: number;
  showWordmark?: boolean;
  priority?: boolean;
  className?: string;
}) {
  return (
    <span
      className={`inline-flex items-center gap-2.5 select-none ${className}`}
    >
      <Image
        src="/images/morah-logo.jpg"
        alt="Morah Escrow Marketplace logo"
        width={size}
        height={size}
        style={{ width: size, height: size }}
        className="rounded-xl object-contain shrink-0"
        priority={priority}
      />
      {/* 
      {showWordmark && (
        <span className="flex flex-col leading-tight">
          <span className="text-base font-black tracking-tight text-slate-900">
            Morah
          </span>
          <span className="text-[10px] font-bold uppercase tracking-wider text-orange-600">
            Escrow Marketplace
          </span>
        </span>
      )} */}
    </span>
  );
}
