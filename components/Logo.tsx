/* eslint-disable @next/next/no-img-element */
import { brand } from "@/lib/data";

export default function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <span className="logo">
      {brand.logo ? (
        <img src={brand.logo} alt="" className="logo-img" />
      ) : (
        <svg className="logo-mark" viewBox="0 0 40 40" aria-hidden="true">
          <circle cx="20" cy="20" r="19" fill="none" stroke="currentColor" strokeWidth="1.4" />
          <path
            d="M11.5 29V20a8.5 8.5 0 0 1 17 0v9"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.6"
            strokeLinecap="round"
          />
          <path d="M16 29v-8.5a4 4 0 0 1 8 0V29z" fill="currentColor" />
        </svg>
      )}
      <span className="logo-text">
        <span className="logo-name">{brand.name}</span>
        {!compact && <span className="logo-sub">{brand.descriptor}</span>}
      </span>
    </span>
  );
}
