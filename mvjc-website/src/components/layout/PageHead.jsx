import HeroPhoto from "@/components/ui/HeroPhoto.jsx";

// Title block at the top of the inner pages (About, Services, Contact): a dark photograph with the
// header over it, the page title in large capitals and a short description bottom right.
// data-hero tells the header where the dark area ends.
export default function PageHead({ eyebrow, lines, photo, children }) {
  return (
    <section className="lx-hero lx-page-hero lx-dark" data-hero data-dark>
      <div className="lx-hero-media">
        <HeroPhoto name={photo} className="lx-enter-photo" />
      </div>
      <div className="lx-container lx-hero-inner">
        <div className="lx-hero-top">
          <div>
            {eyebrow && <p className="lx-label lx-hero-caption lx-enter" style={{ "--d": "80ms" }}>{eyebrow}</p>}
            <h1 className="lx-display" aria-label={lines.join(" ")}>
              {lines.map((line, i) => (
                <span key={line} className="lx-enter-line" style={{ "--d": `${120 + i * 80}ms` }} aria-hidden="true">
                  <span>{line}</span>
                </span>
              ))}
            </h1>
          </div>
        </div>
        <div className="lx-hero-bottom">
          <p className="lx-hero-sub lx-enter" style={{ "--d": "320ms" }}>{children}</p>
        </div>
      </div>
    </section>
  );
}
