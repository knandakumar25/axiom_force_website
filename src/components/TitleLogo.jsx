/**
 * WARDLINE 2157 title display.
 *
 * Uses text until the localized SpriteCook title logo PNGs are regenerated for
 * Wardline 2157 (public/images/axiom_force_title_2d*.png still depict the old title).
 *
 * @param {object} props
 * @param {string} [props.className] - Classes for layout sizing.
 * @param {string} [props.textClassName] - Size classes for the title text.
 * @returns {JSX.Element} The title text element.
 */
export default function TitleLogo({ className = '', textClassName = 'text-xl' }) {
  return (
    <span
      className={`font-mono font-bold uppercase tracking-[0.2em] text-primary-container drop-shadow-[0_0_12px_rgba(0,243,255,0.7)] select-none whitespace-nowrap ${textClassName} ${className}`.trim()}
    >
      WARDLINE 2157
    </span>
  );
}
