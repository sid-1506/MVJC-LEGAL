import StatementReveal from "@/components/ui/StatementReveal.jsx";

// 2. Statement: words turn from grey to brown as you scroll.
export default function Statement() {
  return (
    <section className="lx-statement" id="about">
      <div className="lx-container lx-narrow">
        <StatementReveal text="At MVJC, we make starting and running a business simple. One accountable team for setup, licences and compliance, specialist desks for regulated sectors, and support that continues after the work is done." />
      </div>
    </section>
  );
}
