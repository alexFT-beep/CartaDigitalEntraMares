import { ENTRE_MARES_BRAND } from "@entre-mares/shared";

interface BrandLogoProps {
  className?: string;
  size?: number;
}

export function BrandLogo({ className, size = 60 }: BrandLogoProps) {
  return (
    <img
      className={className}
      src={ENTRE_MARES_BRAND.logoUrl}
      alt={`${ENTRE_MARES_BRAND.name} · ${ENTRE_MARES_BRAND.subtitle}`}
      width={size}
      height={size}
    />
  );
}
