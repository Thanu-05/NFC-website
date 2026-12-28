import { Browser } from "./Phone";

export function DesktopProfile() {
  return (
    <Browser url="onxcard.link/amara" label="Illustration of a Onxcard profile on a desktop browser">
      <div className="desktop-profile" aria-hidden="true">
        <div className="desktop-profile__side">
          <span className="small" style={{ letterSpacing: "0.3em", opacity: 0.6 }}>ONXCARD</span>
          <span className="h3">Amara Perera</span>
          <span className="small" style={{ opacity: 0.7 }}>Brand Strategist · Toronto</span>
        </div>
        <div className="desktop-profile__main">
          <span className="eyebrow">Services</span>
          <div>
            <span className="desktop-profile__chip">Brand strategy</span>
            <span className="desktop-profile__chip">Positioning</span>
            <span className="desktop-profile__chip">Workshops</span>
          </div>
          <span className="eyebrow">Selected work</span>
          <div className="desktop-profile__line" style={{ width: "90%" }} />
          <div className="desktop-profile__line" style={{ width: "72%" }} />
          <div className="desktop-profile__line" style={{ width: "80%" }} />
        </div>
      </div>
    </Browser>
  );
}

const bars = [28, 42, 36, 55, 48, 62, 58, 70, 64, 78, 72, 86];

/** Illustrative analytics dashboard. Shows no real or fabricated figures. */
export function DashboardMockup() {
  return (
    <Browser url="app.onxcard — insights" label="Illustrative dashboard design for profile insights, in development">
      <div className="dash" aria-hidden="true">
        <div className="dash__head">
          <span>Insights</span>
          <span className="status status--in-development">In development</span>
        </div>
        <div className="dash__tiles">
          {["Profile views", "NFC & QR", "Link engagement", "Contact saves"].map((t) => (
            <div className="dash__tile" key={t}><span>{t}</span><b /></div>
          ))}
        </div>
        <div className="dash__chart">{bars.map((h, i) => <i key={i} style={{ height: `${h}%` }} />)}</div>
        <p className="dash__note">Design concept. Illustrative data only.</p>
      </div>
    </Browser>
  );
}
