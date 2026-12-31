interface RenveaLogoProps {
  compact?: boolean;
  className?: string;
}

export default function RenveaLogo({ compact = false, className = '' }: RenveaLogoProps) {
  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`}>
      <svg
        width={compact ? 36 : 42}
        height={compact ? 36 : 42}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        {/* Emerald angled top-right tech corner accent */}
        <path
          d="M34 8L53 19V27"
          stroke="#10B981"
          strokeWidth="3.8"
          strokeLinecap="square"
          strokeLinejoin="miter"
        />
        {/* Open-corner Pure White hexagonal frame */}
        <path
          d="M53 33V45L32 57L11 45V19L28 9.2"
          stroke="#F8FAFC"
          strokeWidth="3.5"
          strokeLinecap="square"
          strokeLinejoin="miter"
        />
        {/* Geometric Pure White R Monogram */}
        <path
          d="M23.5 44V20H34.2C39 20 42 22.7 42 27C42 30.5 39.8 32.9 36.2 33.7L42.8 44H36.6L30.8 34.3H29V44H23.5ZM29 29.8H33.8C35.8 29.8 37.1 28.7 37.1 27C37.1 25.3 35.8 24.3 33.8 24.3H29V29.8Z"
          fill="#F8FAFC"
        />
      </svg>

      <div className="flex flex-col leading-none">
        <span
          className={`font-heading font-bold tracking-[0.14em] text-[#F8FAFC] ${
            compact ? 'text-base' : 'text-lg'
          }`}
        >
          RENVEA
        </span>
        <span className="font-mono-code text-[10px] font-medium tracking-[0.38em] text-[#10B981] mt-1">
          LABS
        </span>
      </div>
    </div>
  );
}