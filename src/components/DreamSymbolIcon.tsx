import type { ReactNode } from 'react';
import type { DreamCategory } from '../data/dreamSymbols/types';

/**
 * Hand-crafted single-stroke archival line-art emblems for all 50 dream symbols
 * and 6 dream categories. Rendered with aria-hidden="true" so they enhance visual
 * scannability and conversion without altering semantic HTML or SEO text.
 */

const STROKE = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.35,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
};

function renderSymbolArtwork(slug: string): ReactNode {
  switch (slug) {
    /* ── ANIMALS ── */
    case 'snakes-dream-meaning':
      return (
        <>
          <path d="M12 29c2.5 2 13.5 2 16 0 2-1.6 1.2-5-2.2-5.6l-10-1.6C12 21.2 11 17.5 14 15.8c2.6-1.5 9.2-1.2 11.4.4 2 1.4 2 4-.6 4.8" />
          <path d="M25.4 16.2l2.6-3.4c1.2-1.2 3.2-1.2 4.2-.1 1 1.1.4 3.1-1.3 3.7l-3.2 1" />
          <circle cx="29.4" cy="14.2" r="0.6" fill="currentColor" stroke="none" />
          <path d="M32.1 13.2l2.4-.9M34.5 12.3l1.3-.9M34.5 12.3l1.4.8" />
        </>
      );

    case 'spiders-dream-meaning':
      return (
        <>
          <ellipse cx="20" cy="23.5" rx="4.2" ry="5.2" />
          <circle cx="20" cy="16" r="2.6" />
          <path d="M20 7v6.4" />
          <path d="M17.5 15l-4.5-3.2-3.5 1.8" />
          <path d="M22.5 15l4.5-3.2 3.5 1.8" />
          <path d="M16.6 18.2L10.5 17 7.5 20.5" />
          <path d="M23.4 18.2L29.5 17l3 3.5" />
          <path d="M16 22l-6 1.5-2.2 4.2" />
          <path d="M24 22l6 1.5 2.2 4.2" />
          <path d="M16.6 26.2L11.5 30l.5 3.5" />
          <path d="M23.4 26.2L28.5 30l-.5 3.5" />
        </>
      );

    case 'dogs-dream-meaning':
      return (
        <>
          <path d="M13 18c-1.8 1-3.5 4.8-2.6 8.2.5 1.8 2.2 1.8 3.2-.2" />
          <path d="M27 18c1.8 1 3.5 4.8 2.6 8.2-.5 1.8-2.2 1.8-3.2-.2" />
          <path d="M13 18c0-5 3.2-8.2 7-8.2s7 3.2 7 8.2v6c0 4.5-3 7.8-7 7.8s-7-3.3-7-7.8v-6z" />
          <circle cx="17.2" cy="19.5" r="0.8" fill="currentColor" stroke="none" />
          <circle cx="22.8" cy="19.5" r="0.8" fill="currentColor" stroke="none" />
          <path d="M18 24c1.2-.8 2.8-.8 4 0-.4 1.2-1.2 1.9-2 1.9s-1.6-.7-2-1.9z" />
          <path d="M20 25.9v2.2M17.2 28.4c1 .9 4.6.9 5.6 0" />
        </>
      );

    case 'cats-dream-meaning':
      return (
        <>
          <path d="M11 19l1.2-9 5.5 4.2a9 9 0 0 1 4.6 0L27.8 10 29 19c.6 7-3.2 11.5-9 11.5S10.4 26 11 19z" />
          <path d="M16.2 20.4c.7-.8 1.9-.8 2.6 0" />
          <path d="M21.2 20.4c.7-.8 1.9-.8 2.6 0" />
          <path d="M18.8 23.6h2.4l-1.2 1.4-1.2-1.4z" />
          <path d="M20 25v1.6M18 26.8c.8.6 3.2.6 4 0" />
          <path d="M6.5 22.8h5M7 25.6l4.6-1M33.5 22.8h-5M33 25.6l-4.6-1" />
        </>
      );

    case 'birds-dream-meaning':
      return (
        <>
          <path d="M6.5 23.5c3.5-8 10.5-11 15-8.5 1-3.5 4.2-6 7.5-5.5 1.8.3 2.5 1.6 2.3 2.8l3.2 1.1-3.1 1.7c-.2 6-5.2 12.2-13 13.8-4.2.8-8.5.4-11.9-.4" />
          <path d="M12.5 24.5c3.2-2.6 8.2-4.6 12-4.2" />
          <path d="M14 28.5l-4.5 3.2M16.5 29l-2.5 3.5" />
          <circle cx="28.3" cy="12.2" r="0.7" fill="currentColor" stroke="none" />
        </>
      );

    case 'horses-dream-meaning':
      return (
        <>
          <path d="M13 31c.2-5 1.5-10.5 3.8-15.2l-1-5.8 4.4 2.4c2.4-.5 5.4.8 7 3.4l2.8 5.2c1.2 1.8 1.5 3.5.4 4.8-1 1.2-3 1.4-4.7.5l-2.9-1.5c-.8 2.2-.8 4.2-.2 6.2" />
          <path d="M16.6 15.8c-2 2.4-4.4 4.6-7.6 5.8" />
          <path d="M14.8 19.8c-1.8 2-3.4 4.2-4.8 6.5" />
          <path d="M23.5 17.5a.8.8 0 1 1 0 .01" />
          <path d="M29.4 24.2c-.5.5-1.1.5-1.6 0" />
        </>
      );

    case 'wolves-dream-meaning':
      return (
        <>
          <path d="M11 20l2-10.5 4.8 4.4c1.4-.4 3-.4 4.4 0L27 9.5 29 20l-2.5 5.2L20 31.5l-6.5-6.3L11 20z" />
          <path d="M15.2 19.5l2.2.8M24.8 19.5l-2.2.8" />
          <path d="M18.4 25.4h3.2L20 27.6l-1.6-2.2z" />
          <path d="M20 27.6v2.2M16.8 23.2L11 22M23.2 23.2L29 22" />
        </>
      );

    case 'butterflies-dream-meaning':
      return (
        <>
          <path d="M20 14v15" />
          <path d="M18.8 12.2c-1.2-2.2-2.8-3.4-4.2-3.4" />
          <path d="M21.2 12.2c1.2-2.2 2.8-3.4 4.2-3.4" />
          <path d="M19.5 17.5C14.2 10.2 6.8 10.5 7.5 16.5c.6 4.2 4.8 6 11.5 4.5" />
          <path d="M20.5 17.5c5.3-7.3 12.7-7 12-1-.6 4.2-4.8 6-11.5 4.5" />
          <path d="M19.2 21.8c-5.8.6-8.6 5.2-6.2 8.2 2.2 2.6 5.8.8 6.8-4" />
          <path d="M20.8 21.8c5.8.6 8.6 5.2 6.2 8.2-2.2 2.6-5.8.8-6.8-4" />
          <circle cx="13.5" cy="16.2" r="1.2" />
          <circle cx="26.5" cy="16.2" r="1.2" />
        </>
      );

    case 'bears-dream-meaning':
      return (
        <>
          <circle cx="12.5" cy="13" r="3" />
          <circle cx="27.5" cy="13" r="3" />
          <path d="M10.5 21.5c0-5.4 4.2-9.5 9.5-9.5s9.5 4.1 9.5 9.5-3.8 9.8-9.5 9.8-9.5-4.4-9.5-9.8z" />
          <ellipse cx="20" cy="24.8" rx="4.2" ry="3.2" />
          <path d="M18.6 23.6h2.8l-1.4 1.5-1.4-1.5z" />
          <circle cx="16" cy="19" r="0.8" fill="currentColor" stroke="none" />
          <circle cx="24" cy="19" r="0.8" fill="currentColor" stroke="none" />
        </>
      );

    case 'lions-dream-meaning':
      return (
        <>
          <path d="M20 6.8l3 2.5 3.8-.8 1.4 3.6 3.6 1.5-.8 3.8 2.4 3-2.4 3 .8 3.8-3.6 1.5-1.4 3.6-3.8-.8-3 2.5-3-2.5-3.8.8-1.4-3.6-3.6-1.5.8-3.8-2.4-3 2.4-3-.8-3.8 3.6-1.5 1.4-3.6 3.8.8L20 6.8z" />
          <path d="M15.2 21c0-3.2 2.1-5.4 4.8-5.4s4.8 2.2 4.8 5.4-2.1 5.6-4.8 5.6-4.8-2.4-4.8-5.6z" />
          <circle cx="18" cy="19.6" r="0.65" fill="currentColor" stroke="none" />
          <circle cx="22" cy="19.6" r="0.65" fill="currentColor" stroke="none" />
          <path d="M19 22.4h2l-1 1.2-1-1.2zM20 23.6v1.2" />
        </>
      );

    case 'bugs-insects-dream-meaning':
      return (
        <>
          <ellipse cx="20" cy="22.8" rx="5.2" ry="6.8" />
          <path d="M20 16v13.6" />
          <path d="M17.2 16c0-2 1.2-3.4 2.8-3.4s2.8 1.4 2.8 3.4" />
          <path d="M18.6 12.8L16 9M21.4 12.8L24 9" />
          <path d="M15 19.5l-4.8-2.2M25 19.5l4.8-2.2" />
          <path d="M14.8 23H9.2M25.2 23h5.6" />
          <path d="M15.6 26.8l-4.4 2.6M24.4 26.8l4.4 2.6" />
        </>
      );

    /* ── WATER & NATURE ── */
    case 'water-dream-meaning':
      return (
        <>
          <path d="M20 7.5c5.2 6.8 8.8 11.4 8.8 16a8.8 8.8 0 0 1-17.6 0c0-4.6 3.6-9.2 8.8-16z" />
          <path d="M15.2 23.2c.2 2.4 2 4.3 4.3 4.6" />
        </>
      );

    case 'ocean-dream-meaning':
      return (
        <>
          <path d="M5.5 16.5c2.2-2.2 4.8-2.2 7 0s4.8 2.2 7 0 4.8-2.2 7 0 4.8 2.2 8 0" />
          <path d="M5.5 22c2.2-2.2 4.8-2.2 7 0s4.8 2.2 7 0 4.8-2.2 7 0 4.8 2.2 8 0" />
          <path d="M5.5 27.5c2.2-2.2 4.8-2.2 7 0s4.8 2.2 7 0 4.8-2.2 7 0 4.8 2.2 8 0" />
          <path d="M14 11a6 6 0 0 1 12 0" />
        </>
      );

    case 'rain-dream-meaning':
      return (
        <>
          <path d="M11.5 21.5h17.2a4.6 4.6 0 0 0 .5-9.2A6.5 6.5 0 0 0 16.6 10a5 5 0 0 0-5.1 4.6 3.6 3.6 0 0 0 0 6.9z" />
          <path d="M14 25.5l-1.5 4.2M20.2 25.5l-1.5 4.2M26.2 25.5l-1.5 4.2M17 30.2l-.8 2.3M23.2 30.2l-.8 2.3" />
        </>
      );

    case 'fire-dream-meaning':
      return (
        <>
          <path d="M20 7c4.2 5.4 8.5 8.8 8.5 15.2a8.5 8.5 0 0 1-17 0c0-3.2 1.5-6 3.2-7.8.4 2 1.4 3.1 2.4 3.4-.6-4.4.8-8 2.9-10.8z" />
          <path d="M20 19.5c2.2 2.4 3.6 4.2 3.6 6.4a3.6 3.6 0 0 1-7.2 0c0-2.2 1.4-4 3.6-6.4z" />
        </>
      );

    case 'tornado-storm-dream-meaning':
      return (
        <>
          <ellipse cx="20" cy="11.5" rx="11.5" ry="3.2" />
          <path d="M10.5 16.5c3.5 1.8 15.5 1.8 19 0" />
          <path d="M13 21.2c3 1.4 11 1.4 14 0" />
          <path d="M16 25.6c2.2 1 6.4 1 8.4 0" />
          <path d="M18.2 29.6c1.4.6 3.4.6 4.4 0" />
          <path d="M20 32.8l-1 1.6" />
        </>
      );

    /* ── PLACES & TRANSITIONS ── */
    case 'house-dream-meaning':
      return (
        <>
          <path d="M7.5 19.2L20 8.5l12.5 10.7" />
          <path d="M10.5 16.8V31h19V16.8" />
          <path d="M17.2 31v-7.5h5.6V31" />
          <rect x="13" y="19" width="3" height="3" rx="0.4" />
          <rect x="24" y="19" width="3" height="3" rx="0.4" />
          <path d="M26 11.8V9.2h2.8v5" />
        </>
      );

    case 'moving-house-dream-meaning':
      return (
        <>
          <path d="M8.5 16.5l10-8 10 8" />
          <path d="M11 14.8v11.7h15V14.8" />
          <path d="M17 26.5v-5h4v5" />
          <rect x="22.5" y="21.5" width="9" height="8" rx="0.8" />
          <path d="M22.5 24.5h9M27 21.5v3" />
          <path d="M6.5 31h27" />
        </>
      );

    case 'doors-dream-meaning':
      return (
        <>
          <path d="M11 32h18" />
          <path d="M13 32V16a7 7 0 0 1 14 0v16" />
          <path d="M15.8 32V16.5a4.2 4.2 0 0 1 8.4 0V32" />
          <circle cx="22.4" cy="23.5" r="0.9" fill="currentColor" stroke="none" />
          <path d="M20 7.2v1.6M11.6 10.6l1.1 1.1M28.4 10.6l-1.1 1.1" />
        </>
      );

    case 'stairs-dream-meaning':
      return (
        <>
          <path d="M8 31h24" />
          <path d="M9 31v-5h5.8v-5h5.8v-5h5.8v-5H32v20" />
          <path d="M10.5 21.5l13-12.5M20 9h3.5v3.5" />
        </>
      );

    case 'bridges-dream-meaning':
      return (
        <>
          <path d="M5.5 23.5h29" />
          <path d="M12 12v18M28 12v18" />
          <path d="M5.5 20.5c3-1.2 5-3.8 6.5-8.5 3.6 6.2 12.4 6.2 16 0 1.5 4.7 3.5 7.3 6.5 8.5" />
          <path d="M16 17.6v5.9M20 18.4v5.1M24 17.6v5.9" />
          <path d="M6.5 29c2.5-1.4 5-1.4 7.5 0s5 1.4 7.5 0 5-1.4 7.5 0 3.2.8 4.5 0" />
        </>
      );

    case 'elevators-dream-meaning':
      return (
        <>
          <rect x="9" y="8" width="22" height="24" rx="1.5" />
          <path d="M20 8v24" />
          <path d="M14.5 16.5l-2.5 3h5l-2.5-3z" />
          <path d="M25.5 23.5l-2.5-3h5l-2.5 3z" />
        </>
      );

    case 'trains-dream-meaning':
      return (
        <>
          <rect x="10.5" y="8.5" width="19" height="17" rx="3" />
          <path d="M13.5 12h13v6.5h-13z" />
          <circle cx="15" cy="22" r="1.2" />
          <circle cx="25" cy="22" r="1.2" />
          <path d="M14 25.5L9.5 32M26 25.5L30.5 32M12.2 28.5h15.6" />
          <path d="M17.5 6h5" />
        </>
      );

    case 'car-losing-control-dream-meaning':
      return (
        <>
          <circle cx="20" cy="20" r="11.5" />
          <circle cx="20" cy="20" r="3" />
          <path d="M8.8 18.5c4.2-1 8-1.5 11.2-1.5s7 .5 11.2 1.5" />
          <path d="M17.6 22l-4.4 8.2M22.4 22l4.4 8.2" />
          <path d="M6.2 10.5c1.6-2 3.8-3.4 6.2-4M33.8 10.5c-1.6-2-3.8-3.4-6.2-4" />
        </>
      );

    case 'missed-flight-dream-meaning':
      return (
        <>
          <path d="M31.5 11.5l-3.8 3.8 2.8 12.2-2.6 2.6-5.2-9.6-5.4 5.4.8 4.4-2 2-2.6-4.8-4.8-2.6 2-2 4.4.8 5.4-5.4-9.6-5.2 2.6-2.6 12.2 2.8 3.8-3.8c1-1 2.8-1 3.7 0 .9.9.9 2.7-.2 3.7z" />
        </>
      );

    case 'lost-in-public-dream-meaning':
      return (
        <>
          <circle cx="20" cy="20" r="11.5" />
          <path d="M20 8.5v2.5M20 29v2.5M8.5 20H11M29 20h2.5" />
          <polygon points="24.5,15.5 21.8,21.8 15.5,24.5 18.2,18.2" />
          <circle cx="20" cy="20" r="1" fill="currentColor" stroke="none" />
        </>
      );

    case 'failing-exam-dream-meaning':
      return (
        <>
          <path d="M12 7.5h12l5 5V32H12V7.5z" />
          <path d="M24 7.5v5h5" />
          <path d="M16 17h9M16 21h9M16 25h5" />
          <path d="M23.5 24.5l4.2 4.2M27.7 24.5l-4.2 4.2" />
        </>
      );

    case 'being-late-dream-meaning':
      return (
        <>
          <circle cx="20" cy="21" r="10.5" />
          <path d="M20 14.5V21l4.5 2.8" />
          <path d="M17 7.5h6M20 7.5v3" />
          <path d="M9.5 11.5l3-2.5M30.5 11.5l-3-2.5" />
        </>
      );

    /* ── SYMBOLS & OBJECTS ── */
    case 'keys-dream-meaning':
      return (
        <>
          <circle cx="14" cy="14" r="5.5" />
          <circle cx="14" cy="14" r="2" />
          <path d="M18 18l12.5 12.5" />
          <path d="M25.5 25.5l-2.6 2.6M28.8 28.8L26.2 31.4" />
        </>
      );

    case 'mirror-dream-meaning':
      return (
        <>
          <ellipse cx="20" cy="17.5" rx="8" ry="10.5" />
          <ellipse cx="20" cy="17.5" rx="5.6" ry="8" />
          <path d="M16.8 14l4.8-3.8M16.2 18.2l6.2-4.8" />
          <path d="M20 28v4.5M14.5 32.5h11" />
        </>
      );

    case 'teeth-falling-out-dream-meaning':
      return (
        <>
          <path d="M13 13c0-3.5 2.5-5.5 4.8-4.5 1.2.5 3.2.5 4.4 0 2.3-1 4.8 1 4.8 4.5 0 4.2-1.8 6.8-2.2 12.5-.2 2.2-1.4 3.6-2.5 3.6s-1.6-2.2-2.3-4.8c-.7 2.6-1.2 4.8-2.3 4.8s-2.3-1.4-2.5-3.6C14.8 19.8 13 17.2 13 13z" />
          <path d="M16.2 12c1.2 1.2 6.4 1.2 7.6 0" />
        </>
      );

    case 'money-dream-meaning':
      return (
        <>
          <circle cx="20" cy="20" r="11" />
          <circle cx="20" cy="20" r="8" />
          <path d="M20 13.5v13" />
          <path d="M22.8 16.5c-.6-1.2-1.7-1.8-2.9-1.8-1.6 0-2.9.9-2.9 2.3s1.2 2 3 2.4c1.8.4 3 1 3 2.6 0 1.4-1.3 2.4-3.1 2.4-1.4 0-2.5-.6-3.1-1.8" />
        </>
      );

    case 'rings-dream-meaning':
      return (
        <>
          <circle cx="20" cy="22.5" r="8.8" />
          <circle cx="20" cy="22.5" r="6.4" />
          <path d="M15.8 11.2l2.1-3.2h4.2l2.1 3.2L20 15.2l-4.2-4z" />
          <path d="M15.8 11.2h8.4" />
        </>
      );

    case 'blood-dream-meaning':
      return (
        <>
          <path d="M20 8c4.6 6.2 8.2 10.6 8.2 15.2a8.2 8.2 0 0 1-16.4 0C11.8 18.6 15.4 14.2 20 8z" />
          <path d="M20 14.8c2.4 3.4 4.2 5.8 4.2 8.2a4.2 4.2 0 0 1-8.4 0" />
          <path d="M20 31v1.5" />
        </>
      );

    case 'hair-falling-out-dream-meaning':
      return (
        <>
          <path d="M11 9.5c5.5 2 3.5 9.5 1 13.5-2 3.2-1 6.5 1.8 8.5" />
          <path d="M20 8c5.5 2.4 3.2 10.5.6 14.8-2 3.4-.8 6.8 2 8.8" />
          <path d="M29 9.5c4.5 2.6 2.8 9.2.6 13-1.8 3-.8 6 1.4 8" />
        </>
      );

    /* ── FLYING & FALLING ── */
    case 'flying-dream-meaning':
      return (
        <>
          <path d="M6.5 19c4-7 10.5-8.5 13.5-3.2C23 10.5 29.5 12 33.5 19" />
          <path d="M10.5 22.8c3.6-4.2 7.5-4.4 9.5-.8 2-3.6 5.9-3.4 9.5.8" />
          <path d="M20 15.8V28M16.2 26.8l3.8-2.2 3.8 2.2" />
        </>
      );

    case 'falling-dream-meaning':
      return (
        <>
          <path d="M28.5 8.5c-5.5 1.8-12 6.8-15.2 14.2-1.4 3.2-1.5 6.8-1 8.8 3-1 6.6-2.4 9.5-5.2 5.4-5.2 7.6-12 6.7-17.8z" />
          <path d="M28.5 8.5L10.5 32.5" />
          <path d="M20.2 19.6L16 17.5M23.6 15.2l-3.6-1.6M16.8 24.4l5.2.8" />
        </>
      );

    case 'being-chased-dream-meaning':
      return (
        <>
          <circle cx="23.5" cy="11.2" r="2.6" />
          <path d="M14.5 19.5l5.5-3 4.2 2.4 4.5-.8" />
          <path d="M20 16.5l-2.5 6.8 4.8 3.2-1 5.5" />
          <path d="M17.5 23.3L12 27.5l-3.5-.8" />
          <path d="M6.5 13h5M5.5 17h4.5M7 21h3.5" />
        </>
      );

    case 'running-in-slow-motion-dream-meaning':
      return (
        <>
          <path d="M12.5 8.5h15M12.5 31.5h15" />
          <path d="M14.5 8.5c0 6.5 5.5 8 5.5 11.5s-5.5 5-5.5 11.5" />
          <path d="M25.5 8.5c0 6.5-5.5 8-5.5 11.5s5.5 5 5.5 11.5" />
          <path d="M17.5 28.5h5M18.8 14.2h2.4" />
          <circle cx="20" cy="24.8" r="0.6" fill="currentColor" stroke="none" />
        </>
      );

    /* ── PEOPLE & RELATIONSHIPS ── */
    case 'ex-partner-dream-meaning':
      return (
        <>
          <circle cx="15.2" cy="15.5" r="3.6" />
          <path d="M9.2 29.5c0-3.6 2.6-6.5 6-6.5 2 0 3.7 1 4.8 2.5" />
          <circle cx="25.5" cy="15.5" r="3.6" />
          <path d="M21 23.5c1.2-.3 2.8-.5 4.5-.5 3.4 0 6 2.9 6 6.5" />
          <path d="M20.2 10.5l-1 2.2 1.8 1-1.2 2.4" />
        </>
      );

    case 'baby-dream-meaning':
      return (
        <>
          <circle cx="20" cy="14" r="4.8" />
          <path d="M19.2 9.4c1.2-.8 2.4 0 2 1.4" />
          <path d="M13 21.8c0-2.6 3.1-3.2 7-3.2s7 .6 7 3.2c0 5.8-3 10.2-7 10.2s-7-4.4-7-10.2z" />
          <path d="M14.2 22.8l11.6 3.4M25.8 22.8L14.2 26.2" />
          <path d="M17.8 13.8h.1M22.2 13.8h.1" />
        </>
      );

    case 'death-transformation-dream-meaning':
      return (
        <>
          <path d="M20 11c3 2.8 4.4 6.8 4.4 10.2S22.4 27 20 28.8c-2.4-1.8-4.4-4.2-4.4-7.6S17 13.8 20 11z" />
          <path d="M16 25.5c-4.4-1-7-4.2-7.2-8.4 3.4.2 6.2 1.8 7.6 4.4" />
          <path d="M24 25.5c4.4-1 7-4.2 7.2-8.4-3.4.2-6.2 1.8-7.6 4.4" />
          <path d="M10.5 30.5h19" />
          <path d="M20 7.2v1.6" />
        </>
      );

    case 'pregnancy-dream-meaning':
      return (
        <>
          <path d="M20 31V15" />
          <path d="M20 22c-5 0-8-2.8-8-7.2 4.6 0 7.6 2.6 8 7.2z" />
          <path d="M20 18.5c4.8 0 7.8-2.8 7.8-7-4.4 0-7.4 2.4-7.8 7z" />
          <path d="M13 31c2.5-1.5 11.5-1.5 14 0" />
          <circle cx="20" cy="9.2" r="1.4" />
        </>
      );

    case 'wedding-dream-meaning':
      return (
        <>
          <circle cx="15.8" cy="21" r="7.5" />
          <circle cx="24.2" cy="21" r="7.5" />
          <path d="M20 9.5l1 2.2 2.2.8-2.2.8-1 2.2-1-2.2-2.2-.8 2.2-.8 1-2.2z" />
        </>
      );

    case 'deceased-loved-one-dream-meaning':
      return (
        <>
          <ellipse cx="20" cy="9.2" rx="6.5" ry="1.8" />
          <path d="M20 12.2c2 2.6 3 4.2 3 5.8a3 3 0 0 1-6 0c0-1.6 1-3.2 3-5.8z" />
          <rect x="15.5" y="21" width="9" height="10.5" rx="0.8" />
          <path d="M12.5 31.5h15" />
        </>
      );

    case 'cheating-partner-dream-meaning':
      return (
        <>
          <path d="M20 29.8S8.5 23 8.5 15.6A6 6 0 0 1 20 13.2a6 6 0 0 1 11.5 2.4C31.5 23 20 29.8 20 29.8z" />
          <path d="M20 13.4l-2 4.6 3.6 2.8-2.4 5.2" />
        </>
      );

    case 'stranger-dream-meaning':
      return (
        <>
          <circle cx="20" cy="14.5" r="5" />
          <path d="M10.5 31c0-5.4 4.2-9.5 9.5-9.5s9.5 4.1 9.5 9.5" />
          <path d="M14.5 10.5c1.8-2.4 9.2-2.4 11 0" />
          <path d="M17.5 15.5h5" />
        </>
      );

    case 'crowd-dream-meaning':
      return (
        <>
          <circle cx="20" cy="13.5" r="3.4" />
          <path d="M13.5 29.5c0-4 2.9-7 6.5-7s6.5 3 6.5 7" />
          <circle cx="11.2" cy="16" r="2.6" />
          <path d="M6.8 29.5c0-3 1.9-5.4 4.4-5.4 1 0 1.9.4 2.6 1" />
          <circle cx="28.8" cy="16" r="2.6" />
          <path d="M33.2 29.5c0-3-1.9-5.4-4.4-5.4-1 0-1.9.4-2.6 1" />
        </>
      );

    case 'naked-in-public-dream-meaning':
      return (
        <>
          <path d="M20 12c-5.5 0-10.2 3.2-12.5 8 2.3 4.8 7 8 12.5 8s10.2-3.2 12.5-8c-2.3-4.8-7-8-12.5-8z" />
          <circle cx="20" cy="20" r="3.6" />
          <circle cx="20" cy="20" r="1.2" fill="currentColor" stroke="none" />
          <path d="M20 7.5V9M13 9.2l.8 1.4M27 9.2l-.8 1.4" />
        </>
      );

    case 'crying-dream-meaning':
      return (
        <>
          <path d="M9.5 17.5c2.2 2.4 5 2.4 7.2 0" />
          <path d="M23.3 17.5c2.2 2.4 5 2.4 7.2 0" />
          <path d="M13.2 22.8c1.8 2.4 2.9 4.2 2.9 5.8a2.9 2.9 0 0 1-5.8 0c0-1.6 1.1-3.4 2.9-5.8z" />
          <path d="M26.8 21.8c1.5 2 2.4 3.4 2.4 4.7a2.4 2.4 0 0 1-4.8 0c0-1.3.9-2.7 2.4-4.7z" />
        </>
      );

    default:
      return (
        <>
          <path d="M24 10.5a9.5 9.5 0 1 0 5.5 14.5A7.5 7.5 0 0 1 24 10.5z" />
          <path d="M26.5 11.5l.7 1.8 1.8.7-1.8.7-.7 1.8-.7-1.8-1.8-.7 1.8-.7.7-1.8z" />
        </>
      );
  }
}

export function DreamSymbolGlyph({
  slug,
  className = 'w-6 h-6',
}: {
  slug: string;
  className?: string;
}) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true" {...STROKE}>
      {renderSymbolArtwork(slug)}
    </svg>
  );
}

const MEDALLION_SIZES = {
  sm: { box: 'w-8 h-8', svg: 'w-5 h-5' },
  md: { box: 'w-12 h-12', svg: 'w-7 h-7' },
  lg: { box: 'w-[76px] h-[76px] sm:w-[84px] sm:h-[84px]', svg: 'w-11 h-11 sm:w-12 sm:h-12' },
} as const;

export function DreamSymbolMedallion({
  slug,
  size = 'md',
  className = '',
}: {
  slug: string;
  size?: keyof typeof MEDALLION_SIZES;
  className?: string;
}) {
  const s = MEDALLION_SIZES[size];
  return (
    <span
      aria-hidden="true"
      className={`inline-flex items-center justify-center rounded-full bg-[#F2ECE1] border border-[#DFD5C3] text-[#8A651E] group-hover:border-[#B88E3A] group-hover:bg-[#EAE0CE] group-hover:text-[#161B2E] transition-colors shrink-0 ${s.box} ${className}`}
    >
      <DreamSymbolGlyph slug={slug} className={s.svg} />
    </span>
  );
}

export function DreamCategoryIcon({
  category,
  className = 'w-4 h-4',
}: {
  category: DreamCategory | 'All';
  className?: string;
}) {
  let content: ReactNode;
  switch (category) {
    case 'Animals':
      // Minimalist crescent butterfly / creature wing
      content = renderSymbolArtwork('butterflies-dream-meaning');
      break;
    case 'Water & Nature':
      content = renderSymbolArtwork('water-dream-meaning');
      break;
    case 'Places & Transitions':
      content = renderSymbolArtwork('doors-dream-meaning');
      break;
    case 'Symbols & Objects':
      content = renderSymbolArtwork('keys-dream-meaning');
      break;
    case 'Flying & Falling':
      content = renderSymbolArtwork('flying-dream-meaning');
      break;
    case 'People & Relationships':
      content = renderSymbolArtwork('wedding-dream-meaning');
      break;
    default:
      // Crescent moon & star for "All"
      content = (
        <>
          <path d="M24 10.5a9.5 9.5 0 1 0 5.5 14.5A7.5 7.5 0 0 1 24 10.5z" />
          <path d="M26.5 11.5l.7 1.8 1.8.7-1.8.7-.7 1.8-.7-1.8-1.8-.7 1.8-.7.7-1.8z" />
        </>
      );
      break;
  }

  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true" {...STROKE}>
      {content}
    </svg>
  );
}
