export function Phone({ children, label }: { children: React.ReactNode; label?: string }) {
  return (
    <div className="phone" role={label ? "img" : undefined} aria-label={label}>
      <div className="phone__screen">
        <div className="phone__island" />
        {children}
      </div>
    </div>
  );
}

/** Sample digital identity profile, rendered inside a Phone. */
export function ProfileScreen() {
  return (
    <div className="profile" aria-hidden="true">
      <div className="profile__cover" />
      <div className="profile__body">
        <div className="profile__avatar" />
        <div>
          <div className="profile__name">Amara Perera</div>
          <div className="profile__role">Brand Strategist · Toronto</div>
        </div>
        <p className="profile__bio">Helping considered brands find their voice.</p>
        <div className="profile__save">Save contact</div>
        <div className="profile__links">
          <div className="profile__link">Portfolio</div>
          <div className="profile__link">LinkedIn</div>
          <div className="profile__link">Services</div>
        </div>
        <div className="profile__sample">Sample profile</div>
      </div>
    </div>
  );
}

export function Browser({ url, children, label }: { url: string; children: React.ReactNode; label?: string }) {
  return (
    <div className="browser" role={label ? "img" : undefined} aria-label={label}>
      <div className="browser__bar" aria-hidden="true">
        <i /><i /><i />
        <span className="browser__url">{url}</span>
      </div>
      {children}
    </div>
  );
}

/** Decorative QR-style pattern. Not a scannable code. */
export function QrPattern() {
  const cells: [number, number][] = [];
  let seed = 7;
  for (let y = 0; y < 21; y++)
    for (let x = 0; x < 21; x++) {
      const inFinder = (x < 8 && y < 8) || (x > 12 && y < 8) || (x < 8 && y > 12);
      seed = (seed * 9301 + 49297) % 233280;
      if (!inFinder && seed / 233280 > 0.52) cells.push([x, y]);
    }
  const finder = (x: number, y: number) => (
    <g key={`${x}-${y}`}>
      <rect x={x} y={y} width="7" height="7" fill="none" stroke="#101010" strokeWidth="1" transform="translate(0.5 0.5)" />
      <rect x={x + 2} y={y + 2} width="3" height="3" fill="#101010" />
    </g>
  );
  return (
    <svg viewBox="0 0 21 21" aria-hidden="true" shapeRendering="crispEdges">
      {cells.map(([x, y]) => <rect key={`${x}.${y}`} x={x} y={y} width="1" height="1" fill="#101010" />)}
      {finder(0, 0)}{finder(14, 0)}{finder(0, 14)}
    </svg>
  );
}
