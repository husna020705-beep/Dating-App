import { useState } from 'react';
import { Lock } from 'lucide-react';
import { getInitials } from '../utils/profileHelpers';

interface ModestyImageProps {
  src?: string;
  alt: string;
  name: string;
  photoRevealed: boolean;
  className?: string;
  compact?: boolean;
}

export function ModestyImage({
  src,
  alt,
  name,
  photoRevealed,
  className = 'aspect-[3/4] w-full',
  compact = false,
}: ModestyImageProps) {
  const [imgError, setImgError] = useState(false);
  const hasValidPhoto = Boolean(src) && !imgError;

  return (
    <div
      className={`relative overflow-hidden bg-gradient-to-br from-[#4A153B]/15 via-[#F3EFE9] to-[#C5A059]/20 ${className}`}
    >
      {hasValidPhoto ? (
        <img
          src={src}
          alt={photoRevealed ? alt : `${name} (photo protected)`}
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className={`h-full w-full object-cover transition-all duration-300 ${
            photoRevealed ? '' : 'scale-110 blur-2xl brightness-90 saturate-75'
          }`}
        />
      ) : (
        <div
          className={`flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#4A153B]/12 via-[#F3EFE9] to-[#C5A059]/20 ${
            photoRevealed ? '' : 'blur-sm'
          }`}
        >
          <span className="font-display text-4xl font-semibold text-[#4A153B]">
            {getInitials(name)}
          </span>
        </div>
      )}

      {!photoRevealed && (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#21171D]/45 p-4 text-center backdrop-blur-md">
          <div className="flex h-11 w-11 items-center justify-center rounded-full border border-[#C5A059]/70 bg-[#4A153B]/90 text-[#FAF8F5] shadow-md">
            <Lock className="h-5 w-5 text-[#C5A059]" />
          </div>
          {!compact && (
            <div className="mt-3 max-w-[210px]">
              <p className="text-xs font-semibold tracking-wide text-white">
                Modesty Photo Guard
              </p>
              <p className="mt-1 text-[11px] leading-relaxed text-[#FAF8F5]/85">
                Photo hidden by owner. Only {name.split(' ')[0]} can reveal it in My Profile.
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
