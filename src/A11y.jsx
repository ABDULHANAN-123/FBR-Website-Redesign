import { useState, useEffect, useLayoutEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { PersonStanding, X } from 'lucide-react';
import './a11y.css';
import { useTranslation } from 'react-i18next';
import { p } from './i18n';

const STORAGE_KEY = 'fbr:a11y';

const DEFAULTS = {
  textSize: 1,
  spacing: false,
  contrast: false,
  links: false,
  font: false,
  motion: false,
};

const TEXT_SIZES = [
  { value: 1, label: '100%' },
  { value: 1.15, label: '115%' },
  { value: 1.3, label: '130%' },
  { value: 1.5, label: '150%' },
];

const TOGGLES = [
  { key: 'contrast', label: p('High contrast','زیادہ کنٹراسٹ') },
  { key: 'links', label: p('Underline links','لنکس پر لکیر') },
  { key: 'spacing', label: p('More text spacing','حروف میں زیادہ فاصلہ') },
  { key: 'font', label: p('Easy-to-read font','آسان فونٹ') },
  { key: 'motion', label: p('Reduce motion','حرکت کم کریں') },
];

function loadSettings() {
  try {
    const saved = JSON.parse(window.localStorage.getItem(STORAGE_KEY)) || {};
    const settings = { ...DEFAULTS };
    if (TEXT_SIZES.some((size) => size.value === saved.textSize)) {
      settings.textSize = saved.textSize;
    }
    TOGGLES.forEach(({ key }) => {
      settings[key] = saved[key] === true;
    });
    return settings;
  } catch {
    return { ...DEFAULTS };
  }
}

export default function AccessibilityToolbar() {
  const [settings, setSettings] = useState(loadSettings);
  const [isOpen, setIsOpen] = useState(false);
  const wrapperRef = useRef(null);
  const buttonRef = useRef(null);
  const { pathname } = useLocation();
  const { t } = useTranslation();

  // Apply to <html> before paint, then remember the choice
  useLayoutEffect(() => {
    const root = document.documentElement;
    root.style.zoom = settings.textSize;
    TOGGLES.forEach(({ key }) => {
      root.toggleAttribute(`data-a11y-${key}`, settings[key]);
    });
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
    } catch {
      // Storage blocked: settings still work for this visit
    }
  }, [settings]);

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!isOpen) return undefined;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setIsOpen(false);
        buttonRef.current?.focus();
      }
    };
    const handleOutside = (e) => {
      if (!wrapperRef.current?.contains(e.target)) setIsOpen(false);
    };

    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('pointerdown', handleOutside);
    document.addEventListener('focusin', handleOutside);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('pointerdown', handleOutside);
      document.removeEventListener('focusin', handleOutside);
    };
  }, [isOpen]);

  const update = (key, value) => setSettings((prev) => ({ ...prev, [key]: value }));

  return (
    <div className="a11y" ref={wrapperRef}>
      <button
        ref={buttonRef}
        type="button"
        className="a11y__trigger"
        aria-label="Accessibility settings"
        title="Accessibility settings"
        aria-expanded={isOpen}
        aria-controls="a11y-panel"
        onClick={() => setIsOpen((prev) => !prev)}
      >
        <PersonStanding size={24} aria-hidden="true" />
      </button>

      {isOpen && (
        <div id="a11y-panel" className="a11y__panel" role="dialog" aria-labelledby="a11y-title">
          <div className="a11y__head">
            <h2 id="a11y-title" className="a11y__title">{t(p('Accessibility','رسائی'))}</h2>
            <button
              type="button"
              className="a11y__trigger"
              aria-label="Close accessibility settings"
              onClick={() => {
                setIsOpen(false);
                buttonRef.current?.focus();
              }}
            >
              <X size={20} aria-hidden="true" />
            </button>
          </div>

          <fieldset className="a11y__sizes">
            <legend>{t(p('Text size','متن کا سائز'))}</legend>
            {TEXT_SIZES.map(({ value, label }) => (
              <label key={value} className="a11y__size">
                <input
                  type="radio"
                  name="a11y-text-size"
                  checked={settings.textSize === value}
                  onChange={() => update('textSize', value)}
                />
                <span>{label}</span>
              </label>
            ))}
          </fieldset>

          {TOGGLES.map(({ key, label }) => (
            <label key={key} className="a11y__toggle">
              <span>{t(label)}</span>
              <input
                type="checkbox"
                role="switch"
                checked={settings[key]}
                onChange={(e) => update(key, e.target.checked)}
              />
            </label>
          ))}

          <button
            type="button"
            className="btn alt a11y__reset"
            onClick={() => setSettings({ ...DEFAULTS })}
          >
            {t(p('Reset settings','دوبارہ ترتیب دیں'))}
          </button>
        </div>
      )}
    </div>
  );
}
