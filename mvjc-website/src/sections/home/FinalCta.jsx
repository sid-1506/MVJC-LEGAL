import { Link } from "react-router-dom";
import { SITE } from "@/config/site.js";
import { FINAL_CTA } from "@/data/home.js";
import { telHref, whatsappHref } from "@/lib/contact-links.js";
import { Section, SectionHeader } from "@/components/ui/Section.jsx";
import { PairLink } from "@/components/ui/ArrowLink.jsx";
import Icon from "@/components/ui/Icon.jsx";
import EnquiryForm from "@/components/forms/EnquiryForm.jsx";

// 3.11 Final call to action (brief), in the reference "About" layout: pill and two-tone statement,
// then a text card with the ways to reach the team, beside the short enquiry form.
export default function FinalCta() {
  return (
    <Section labelledBy="final-title">
      <SectionHeader id="final-title" label={FINAL_CTA.label} parts={["Have a Business Requirement?", "Let Us Help You Navigate It with Clarity."]} layout="split" />
      <div className="lx-bento lx-final">
        <article className="lx-card lx-intro-card">
          <span className="lx-card-icon"><Icon name="message" size={30} strokeWidth={1.5} /></span>
          <p className="lx-intro-card-text">{FINAL_CTA.text}</p>
          <ul className="lx-mini is-contact">
            <li>
              <Icon name="phone" size={18} />
              <a href={telHref}>{SITE.phone}</a>
            </li>
            <li>
              <Icon name="whatsapp" size={18} />
              <a href={whatsappHref()} target="_blank" rel="noopener noreferrer">{FINAL_CTA.whatsapp}</a>
            </li>
            <li>
              <Icon name="calendar" size={18} />
              <Link to="/consultation">Book a time</Link>
            </li>
          </ul>
          <div className="lx-card-foot">
            <PairLink to="/consultation">{FINAL_CTA.primary}</PairLink>
          </div>
        </article>
        <EnquiryForm title="Send an enquiry" text="Our team will call you back." />
      </div>
    </Section>
  );
}
