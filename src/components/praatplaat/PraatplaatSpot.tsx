/**
 * PraatplaatSpot - Individueel icoon op de praatplaat (#72)
 *
 * Toont een luidspreker-icoon op x,y-positie.
 * Bij meerdere submissions op dezelfde plek: getal in badge.
 * Hover toont leerlingnaam, of de titel als het album zonder namen gedeeld is.
 */

import { useState } from 'react';
import { Volume2, AlertCircle } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import type { PraatplaatSubmission } from '../../lib/praatplaat';

interface PraatplaatSpotProps {
  /** Alleen naam en titel worden gebruikt (label + tooltip) — zo kan ook het
   *  presentatiescherm (M5) met eigen playlist-items spots renderen. */
  submissions: Array<Pick<PraatplaatSubmission, 'student_name'> & { composition_name?: string }>;
  x: number; // 0-1 genormaliseerd
  y: number; // 0-1 genormaliseerd
  isPlaying: boolean;
  hasError?: boolean;
  onClick: () => void;
}

export function PraatplaatSpot({ submissions, x, y, isPlaying, hasError, onClick }: PraatplaatSpotProps) {
  const { t } = useTranslation();
  const [isHovered, setIsHovered] = useState(false);
  const count = submissions.length;
  const names = submissions.map((s) => s.student_name || s.composition_name || '');
  const label = count === 1 ? names[0] : `${count}`;

  return (
    <div
      className="absolute -translate-x-1/2 -translate-y-1/2 z-10"
      style={{ left: `${x * 100}%`, top: `${y * 100}%` }}
    >
      {/* Hover tooltip */}
      {isHovered && (
        <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 pointer-events-none z-20">
          <div className="bg-black/80 text-white text-xs rounded-lg px-2.5 py-1.5 whitespace-nowrap shadow-lg">
            {hasError
              ? t('teacher.praatplaat.playbackError')
              : names.filter(Boolean).join(', ')
            }
          </div>
        </div>
      )}

      {/* Icoon */}
      <button
        type="button"
        onClick={onClick}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className={`
          relative w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center
          transition-all duration-200 cursor-pointer border-3
          ${hasError
            ? 'bg-error-100 border-error-400 shadow-md'
            : isPlaying
              ? 'bg-accent-500 border-accent-600 shadow-lg shadow-accent-500/40 scale-110 animate-pulse'
              : 'bg-white/40 border-accent-400 hover:bg-white/60 hover:scale-110 shadow-md backdrop-blur-sm'
          }
        `}
        aria-label={hasError ? t('teacher.praatplaat.playbackError') : label}
      >
        {hasError
          ? <AlertCircle className="w-5 h-5 sm:w-6 sm:h-6 text-error-500" />
          : <Volume2 className={`w-5 h-5 sm:w-6 sm:h-6 ${isPlaying ? 'text-white' : 'text-text-main'}`} />
        }

        {/* Badge voor meerdere submissions */}
        {count > 1 && (
          <span className={`absolute -top-1 -right-1 min-w-[20px] h-5 rounded-full text-xs font-bold flex items-center justify-center px-1 ${
            isPlaying ? 'bg-white text-accent-600' : 'bg-accent-500 text-white'
          }`}>
            {count}
          </span>
        )}
      </button>
    </div>
  );
}

export default PraatplaatSpot;
