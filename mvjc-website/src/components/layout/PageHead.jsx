// Title block at the top of the inner pages (Services, Contact).
export default function PageHead({ title, children }) {
  return (
    <section className="lx-page-head">
      <div className="lx-container lx-hero-head">
        <h1 className="lx-title lx-rise">{title}</h1>
        <p className="lx-sub lx-rise" style={{ animationDelay: "120ms" }}>
          {children}
        </p>
      </div>
    </section>
  );
}
