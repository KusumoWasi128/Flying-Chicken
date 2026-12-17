import React from 'react';
import type { ChickenType } from '../game/types';

export const FlyingChickenLogo: React.FC<{ className?: string }> = ({ className = 'w-80' }) => (
  <svg
    viewBox="0 0 460 140"
    className={className}
    role="img"
    aria-label="Flying Chicken"
  >
    <defs>
      <linearGradient id="titleGold" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#FEF08A" />
        <stop offset="55%" stopColor="#FACC15" />
        <stop offset="100%" stopColor="#EA580C" />
      </linearGradient>
      <linearGradient id="titleRed" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#FB7185" />
        <stop offset="50%" stopColor="#EF4444" />
        <stop offset="100%" stopColor="#991B1B" />
      </linearGradient>
      <filter id="logoShadow" x="-10%" y="-10%" width="120%" height="130%">
        <feDropShadow dx="0" dy="5" stdDeviation="3" floodColor="#0F172A" floodOpacity="0.45" />
      </filter>
    </defs>

    {/* Mini Rocky emblem on left */}
    <g transform="translate(46, 72)" filter="url(#logoShadow)">
      <path d="M-12 -32 C-16 -48, -2 -48, 0 -34 C6 -48, 22 -44, 14 -28 Z" fill="#EF4444" stroke="#450A0A" strokeWidth="3.5" />
      <circle cx="0" cy="0" r="32" fill="#EF4444" stroke="#450A0A" strokeWidth="4" />
      <ellipse cx="3" cy="14" rx="19" ry="12" fill="#FECDD3" />
      <circle cx="-4" cy="-6" r="7.5" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2.5" />
      <circle cx="13" cy="-6" r="7.5" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2.5" />
      <circle cx="-2" cy="-6" r="3.2" fill="#0F172A" />
      <circle cx="15" cy="-6" r="3.2" fill="#0F172A" />
      <path d="M-14 -17 L0 -12 M22 -17 L8 -12" stroke="#450A0A" strokeWidth="4.2" strokeLinecap="round" />
      <polygon points="4,0 24,5 6,12" fill="#FBBF24" stroke="#78350F" strokeWidth="2.5" strokeLinejoin="round" />
    </g>

    {/* Wordmark */}
    <g filter="url(#logoShadow)">
      <text
        x="96"
        y="64"
        fontFamily="Arial Rounded MT Bold, Trebuchet MS, sans-serif"
        fontWeight="900"
        fontSize="50"
        letterSpacing="1"
        fill="url(#titleGold)"
        stroke="#451A03"
        strokeWidth="8"
        paintOrder="stroke"
      >
        FLYING
      </text>
      <text
        x="96"
        y="116"
        fontFamily="Arial Rounded MT Bold, Trebuchet MS, sans-serif"
        fontWeight="900"
        fontSize="52"
        letterSpacing="1.5"
        fill="url(#titleRed)"
        stroke="#450A0A"
        strokeWidth="8.5"
        paintOrder="stroke"
      >
        CHICKEN
      </text>
    </g>
  </svg>
);

export const ChickenPortrait: React.FC<{ type: ChickenType; size?: number; className?: string }> = ({
  type,
  size = 38,
  className = '',
}) => {
  const styles: Record<ChickenType, { fill: string; stroke: string; comb: string; belly: string }> = {
    rocky: { fill: '#EF4444', stroke: '#7F1D1D', comb: '#DC2626', belly: '#FECDD3' },
    speedy: { fill: '#FACC15', stroke: '#854D0E', comb: '#F97316', belly: '#FEF9C3' },
    bomber: { fill: '#1E293B', stroke: '#020617', comb: '#F97316', belly: '#475569' },
    heavy: { fill: '#F8FAFC', stroke: '#334155', comb: '#EF4444', belly: '#E2E8F0' },
    splitter: { fill: '#38BDF8', stroke: '#0369A1', comb: '#0284C7', belly: '#E0F2FE' },
    quake: { fill: '#9333EA', stroke: '#4C1D95', comb: '#F59E0B', belly: '#E9D5FF' },
    king_rocky: { fill: '#DC2626', stroke: '#7F1D1D', comb: '#FBBF24', belly: '#FFE4E6' },
    thunder: { fill: '#06B6D4', stroke: '#164E63', comb: '#FDE047', belly: '#CFFAFE' },
    phoenix: { fill: '#F97316', stroke: '#7C2D12', comb: '#FEF08A', belly: '#FFEDD5' },
    aqua: { fill: '#0EA5E9', stroke: '#0C4A6E', comb: '#22D3EE', belly: '#E0F2FE' },
    frost: { fill: '#BAE6FD', stroke: '#0369A1', comb: '#38BDF8', belly: '#F8FAFC' },
  };
  const s = styles[type];

  return (
    <svg width={size} height={size} viewBox="0 0 64 64" className={className} aria-hidden="true">
      {type === 'king_rocky' && (
        <path
          d="M22 22 L4 34 L10 42 L6 50 L24 44 Z"
          fill="#991B1B"
          stroke="#450A0A"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
      )}
      {type === 'phoenix' && (
        <path
          d="M16 32 L3 22 L11 33 L2 40 L15 43 Z"
          fill="#FACC15"
          stroke="#C2410C"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
      )}
      {type === 'aqua' && (
        <path
          d="M16 34 L4 24 L10 35 L4 44 L17 42 Z"
          fill="#22D3EE"
          stroke="#0C4A6E"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
      )}
      {type === 'king_rocky' ? (
        <polygon
          points="20,20 18,6 27,13 32,3 37,13 46,6 44,20"
          fill="#FACC15"
          stroke="#78350F"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
      ) : type === 'thunder' ? (
        <polygon
          points="28,18 22,5 33,10 37,2 40,14 48,8 40,20"
          fill="#FDE047"
          stroke="#164E63"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
      ) : type === 'phoenix' ? (
        <path
          d="M22 18 C20 6, 30 3, 33 13 C37 2, 47 7, 41 19 Z"
          fill="#FEF08A"
          stroke="#9A3412"
          strokeWidth="2.2"
        />
      ) : type === 'aqua' ? (
        <path
          d="M24 19 C22 6, 34 2, 39 14 L44 19 Z"
          fill="#22D3EE"
          stroke="#0C4A6E"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
      ) : type === 'frost' ? (
        <polygon
          points="24,18 22,7 29,14 33,2 37,14 44,7 41,19"
          fill="#E0F2FE"
          stroke="#0284C7"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
      ) : (
        <>
          <circle cx="32" cy="14" r="6" fill={s.comb} stroke={s.stroke} strokeWidth="2.5" />
          <circle cx="38" cy="13" r="6" fill={s.comb} stroke={s.stroke} strokeWidth="2.5" />
        </>
      )}
      <circle cx="32" cy="35" r="20" fill={s.fill} stroke={s.stroke} strokeWidth="3" />
      <ellipse cx="33" cy="44" rx="12" ry="8" fill={s.belly} />
      <circle cx="29" cy="31" r="4.5" fill="#FFFFFF" stroke="#0F172A" strokeWidth="1.8" />
      <circle cx="40" cy="31" r="4.5" fill="#FFFFFF" stroke="#0F172A" strokeWidth="1.8" />
      <circle cx="30" cy="31" r="2" fill="#0F172A" />
      <circle cx="41" cy="31" r="2" fill="#0F172A" />
      <path d="M23 24 L32 27 M46 24 L37 27" stroke={type === 'bomber' ? '#F97316' : type === 'thunder' ? '#FDE047' : type === 'aqua' ? '#CFFAFE' : type === 'frost' ? '#0369A1' : '#0F172A'} strokeWidth="2.8" strokeLinecap="round" />
      <polygon points="34,34 48,38 35,43" fill="#FBBF24" stroke="#78350F" strokeWidth="2" strokeLinejoin="round" />
    </svg>
  );
};
