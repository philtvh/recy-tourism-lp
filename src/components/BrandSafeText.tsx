import React from 'react';

const PROTECTED_TERMS_REGEX =
  /( ?(?:app\.recy\.life|staking\.recy\.life|tour\.recy\.life|@detrash_org|@detrash\.global|cRECYs|cRECY|RECY|DeTrash|D Bot|WhatsApp|QR Code|DeCripto|PSAV\/VASP|CNPJ|Pix|P2P|Light|BRL|USD) ?)/g;

/**
 * Protects Recy brand names and fixed tokens from awkward machine translation
 * while keeping adjacent spaces inside the notranslate span so Google Translate
 * never strips whitespace and glues adjacent words together.
 */
export const BrandSafeText: React.FC<{ text: string }> = ({ text }) => {
  const parts = text.split(PROTECTED_TERMS_REGEX);
  if (parts.length === 1) return <>{text}</>;

  return (
    <>
      {parts.map((part, index) => {
        if (!part) return null;
        if (index % 2 === 1) {
          return (
            <span key={index} className="notranslate" translate="no">
              {part}
            </span>
          );
        }
        return <React.Fragment key={index}>{part}</React.Fragment>;
      })}
    </>
  );
};
