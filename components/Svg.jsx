// Shared SVG pieces: batik kawung pattern, bunga melur sprig, icons.

export function Defs() {
  return (
    <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true">
      <defs>
        <pattern id="kawung" width="24" height="24" patternUnits="userSpaceOnUse">
          <g fill="none" stroke="currentColor" strokeWidth="1.1">
            <ellipse cx="12" cy="6" rx="3.6" ry="6" />
            <ellipse cx="12" cy="18" rx="3.6" ry="6" />
            <ellipse cx="6" cy="12" rx="6" ry="3.6" />
            <ellipse cx="18" cy="12" rx="6" ry="3.6" />
          </g>
          <circle cx="12" cy="12" r="1.6" fill="currentColor" />
        </pattern>

        <symbol id="flower" viewBox="-20 -20 40 40">
          <g className="petal">
            {[0, 72, 144, 216, 288].map((r) => (
              <ellipse key={r} cx="0" cy="-9" rx="5.2" ry="9" transform={`rotate(${r})`} />
            ))}
          </g>
          <circle className="pistil" r="3" />
        </symbol>

        <symbol id="sprig" viewBox="0 0 120 160">
          <path className="stem" d="M60 158 C56 120 66 90 60 50 C58 38 60 30 60 22" />
          <path className="stem" d="M59 112 C44 102 34 90 28 72" />
          <path className="stem" d="M61 92 C78 82 88 70 94 54" />
          <ellipse className="leaf" cx="44" cy="136" rx="15" ry="6" transform="rotate(-32 44 136)" />
          <ellipse className="leaf" cx="76" cy="124" rx="15" ry="6" transform="rotate(30 76 124)" />
          <ellipse className="leaf" cx="40" cy="100" rx="13" ry="5.5" transform="rotate(-50 40 100)" />
          <ellipse className="leaf" cx="82" cy="94" rx="13" ry="5.5" transform="rotate(48 82 94)" />
          <ellipse className="leaf" cx="52" cy="62" rx="11" ry="5" transform="rotate(-55 52 62)" />
          <ellipse className="leaf" cx="70" cy="52" rx="11" ry="5" transform="rotate(55 70 52)" />
          <use href="#flower" x="45" y="7" width="30" height="30" />
          <use href="#flower" x="16" y="56" width="26" height="26" />
          <use href="#flower" x="81" y="40" width="26" height="26" />
        </symbol>

        <symbol id="i-date" viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M3 10h18M8 3v4M16 3v4" /></symbol>
        <symbol id="i-pin" viewBox="0 0 24 24"><path d="M12 21s-6-5.5-6-10a6 6 0 1112 0c0 4.5-6 10-6 10z" /><circle cx="12" cy="11" r="2.2" /></symbol>
        <symbol id="i-list" viewBox="0 0 24 24"><path d="M9 7h11M9 12h11M9 17h11" /><circle cx="4.5" cy="7" r=".9" /><circle cx="4.5" cy="12" r=".9" /><circle cx="4.5" cy="17" r=".9" /></symbol>
        <symbol id="i-photo" viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="16" rx="2" /><circle cx="9" cy="10" r="1.8" /><path d="M3 17l5-5 4 4 3-3 6 6" /></symbol>
        <symbol id="i-chat" viewBox="0 0 24 24"><path d="M4 5h16v11H9l-5 4z" /></symbol>
        <symbol id="i-gift" viewBox="0 0 24 24"><rect x="4" y="10" width="16" height="10" /><rect x="3" y="7" width="18" height="3" /><path d="M12 7v13M12 7C9 7 8 3 10.5 3 12.5 3 12 7 12 7zM12 7c3 0 4-4 1.5-4-2 0-1.5 4-1.5 4z" /></symbol>
        <symbol id="i-rsvp" viewBox="0 0 24 24"><rect x="3" y="6" width="18" height="13" rx="1.5" /><path d="M3 7l9 7 9-7" /></symbol>
        <symbol id="i-music" viewBox="0 0 24 24"><path d="M9 18V6l10-2v12" /><circle cx="6.5" cy="18" r="2.5" /><circle cx="16.5" cy="16" r="2.5" /></symbol>
      </defs>
    </svg>
  );
}

export const Icon = ({ id }) => (
  <svg className="ico" aria-hidden="true"><use href={`#${id}`} /></svg>
);

export const Sprig = ({ size = '' }) => (
  <svg className={`sprig ${size}`} viewBox="0 0 120 160" aria-hidden="true"><use href="#sprig" /></svg>
);

export const Band = () => (
  <svg className="band" aria-hidden="true"><rect width="100%" height="100%" fill="url(#kawung)" /></svg>
);
