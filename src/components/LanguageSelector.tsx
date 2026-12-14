import React from 'react';
import { Language } from '../types/translations';

interface LanguageSelectorProps {
  currentLanguage: Language;
  onLanguageChange: (language: Language) => void;
}

const options: { code: Language; label: string }[] = [
  { code: 'es', label: 'ES' },
  { code: 'de', label: 'DE' }
];

export const LanguageSelector: React.FC<LanguageSelectorProps> = ({
  currentLanguage,
  onLanguageChange
}) => {
  return (
    <div className="inline-flex items-center rounded-full border border-stone-300 bg-white/80 p-0.5" role="group" aria-label="Language">
      {options.map((option) => (
        <button
          key={option.code}
          onClick={() => onLanguageChange(option.code)}
          aria-pressed={currentLanguage === option.code}
          className={`px-2.5 py-1 rounded-full text-xs font-semibold tracking-wide transition-colors ${
            currentLanguage === option.code
              ? 'bg-teal-700 text-white'
              : 'text-stone-600 hover:text-teal-700'
          }`}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
};
