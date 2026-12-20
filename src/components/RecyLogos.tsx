import React from 'react';

/**
 * Official Recy Network V2 Logo (exact geometry & colors from app.recy.life)
 */
export const RecyV2Logo: React.FC<{
  height?: number;
  isDayMode?: boolean;
  forceLightWordmark?: boolean;
  className?: string;
}> = ({ height = 42, isDayMode = true, forceLightWordmark = false, className }) => {
  const wordmarkFill = forceLightWordmark ? '#FFFFFF' : isDayMode ? '#011536' : '#FFFFFF';
  return (
    <svg
      height={height}
      viewBox="0 0 320 240"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="Recy Network"
      style={{ display: 'block', flexShrink: 0 }}
    >
      <path
        d="M 52 134 C 60 66, 118 28, 174 28"
        stroke="#01a75b"
        strokeWidth="4.5"
        strokeLinecap="round"
      />
      <circle cx="52" cy="134" r="7.5" fill="#01a75b" />
      <circle cx="174" cy="28" r="7.5" fill="#01a75b" />

      <path
        d="M 62 132 C 96 98, 150 98, 186 124"
        stroke="#01a75b"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      <circle cx="62" cy="132" r="5" fill="#01a75b" />
      <circle cx="186" cy="124" r="5.5" fill="#01a75b" />

      <path
        d="M 174 40 C 164 95, 192 138, 242 152"
        stroke="#00962F"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <circle cx="174" cy="40" r="6.5" fill="#00962F" />
      <circle cx="242" cy="152" r="6" fill="#00962F" />

      <g fill={wordmarkFill}>
        <rect x="18" y="190" width="11" height="36" />
        <path d="M 18 164 H 52 C 66 164, 75 172, 75 183 C 75 193, 67 200, 56 202 L 77 226 H 63 L 36 193 H 51 C 58 193, 63 189, 63 183 C 63 177, 58 174, 51 174 H 18 Z" />
        <path d="M 102 164 H 146 V 174 H 113 V 189 H 143 V 199 H 113 V 216 H 146 V 226 H 102 Z" />
        <path d="M 222 175 L 214 183 C 208 176, 200 173, 191 173 C 177 173, 167 183, 167 195 C 167 207, 177 217, 191 217 C 200 217, 208 214, 214 207 L 222 215 C 214 223, 203 227, 191 227 C 170 227, 155 213, 155 195 C 155 177, 170 163, 191 163 C 203 163, 214 167, 222 175 Z" />
        <path d="M 236 164 H 249 L 269 190 L 289 164 H 302 L 275 199 V 226 H 263 V 199 Z" />
      </g>
    </svg>
  );
};

/**
 * Official cRECY Wordmark (exact geometry & color from app.recy.life)
 */
export const CrecyWordmark: React.FC<{
  height?: number;
  color?: string;
  className?: string;
}> = ({ height = 18, color = '#01a75b', className }) => (
  <svg
    height={height}
    viewBox="0 0 360 70"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    role="img"
    aria-label="cRECY"
    style={{ display: 'inline-block', verticalAlign: 'middle', flexShrink: 0 }}
  >
    <g fill={color}>
      <path d="M 66 15 L 58 23 C 52 16, 44 13, 35 13 C 21 13, 11 23, 11 35 C 11 47, 21 57, 35 57 C 44 57, 52 54, 58 47 L 66 55 C 58 63, 47 67, 35 67 C 14 67, 0 53, 0 35 C 0 17, 14 3, 35 3 C 47 3, 58 7, 66 15 Z" />
      <rect x="86" y="30" width="11" height="36" />
      <path d="M 86 4 H 120 C 134 4, 143 12, 143 23 C 143 33, 135 40, 124 42 L 145 66 H 131 L 104 33 H 119 C 126 33, 131 29, 131 23 C 131 17, 126 14, 119 14 H 86 Z" />
      <path d="M 166 4 H 210 V 14 H 177 V 29 H 207 V 39 H 177 V 56 H 210 V 66 H 166 Z" />
      <path d="M 284 15 L 276 23 C 270 16, 262 13, 253 13 C 239 13, 229 23, 229 35 C 229 47, 239 57, 253 57 C 262 57, 270 54, 276 47 L 284 55 C 276 63, 265 67, 253 67 C 232 67, 218 53, 218 35 C 218 17, 232 3, 253 3 C 265 3, 276 7, 284 15 Z" />
      <path d="M 296 4 H 309 L 328 30 L 347 4 H 360 L 334 39 V 66 H 322 V 39 Z" />
    </g>
  </svg>
);

/**
 * Official DeTrash / Recy Nested Diamond Emblem
 */
export const DetrashMark: React.FC<{
  size?: number;
  className?: string;
}> = ({ size = 28, className }) => (
  <img
    src="/assets/detrash-icon.png"
    alt="DeTrash / Recy emblem"
    width={size}
    height={size}
    className={className}
    style={{
      width: size,
      height: size,
      objectFit: 'contain',
      display: 'block',
      flexShrink: 0,
      borderRadius: 6
    }}
  />
);
