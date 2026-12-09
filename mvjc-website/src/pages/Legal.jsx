import { Link } from "react-router-dom";
import { DISCLAIMER_POPUP, FOOTER_DISCLAIMER, SITE } from "@/config/site.js";
import { LEGAL_PAGES } from "@/data/legal.js";
import useRouteInfo from "@/hooks/useRouteInfo.js";
import PageBanner from "@/components/layout/PageBanner.jsx";

// Privacy Policy, Terms of Use, Disclaimer and Refund & Cancellation Policy (brief, sections 6
// and 9). Until the advocate-reviewed text arrives, each page says so and shows only what the
// site itself can state.
export default function Legal({ id }) {
  const page = LEGAL_PAGES.find((l) => l.id === id);
  const route = useRouteInfo();
  return (
    <>
      <PageBanner crumbs={route.crumbs} label="Legal" title={page.name} text={page.description} />
      <section className="lx-section is-plain" aria-label={`${page.name} text`}>
        <div className="lx-shell lx-prose">
          {page.pending && (
            <p className="lx-note">
              The final {page.name.toLowerCase()} is being prepared and will be published here. For any question in the meantime, call{" "}
              <a href={`tel:${SITE.phoneHref}`}>{SITE.phone}</a> or <Link to="/contact">contact us</Link>.
            </p>
          )}
          {page.usesDisclaimer && (
            <>
              <p>{DISCLAIMER_POPUP.text.replace(/ By clicking 'I Agree'.*$/, "")}</p>
              <p>{FOOTER_DISCLAIMER}</p>
            </>
          )}
          {page.sections.map((s) => (
            <section key={s.title}>
              <h2 className="lx-h2-sm">{s.title}</h2>
              <p>{s.text}</p>
            </section>
          ))}
        </div>
      </section>
    </>
  );
}
