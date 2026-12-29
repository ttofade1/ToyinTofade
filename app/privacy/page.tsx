import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { pageMetadata } from "@/lib/seo"

export const metadata = pageMetadata({
  title: "Privacy Policy | Prof. Toyin Tofade",
  description:
    "How toyintofade.com handles the information you share through its contact, speaker request and review forms, and how it measures visits without cookies.",
  path: "/privacy",
})

const heading = "mt-12 font-baskerville text-2xl font-bold text-brand-navy"
const body = "mt-4 text-[17px] leading-[1.75] text-brand-ink"
const link = "text-brand-navy underline underline-offset-2 hover:text-brand-gold-text"

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-brand-bg font-lato text-brand-ink">
      <Navigation />
      <article className="mx-auto max-w-[760px] px-7 py-24">
        <p className="text-sm font-bold uppercase tracking-[0.2em] text-brand-gold-text">Privacy</p>
        <h1 className="mt-3 font-baskerville text-[clamp(36px,5vw,52px)] font-bold leading-tight text-brand-navy">
          Privacy Policy
        </h1>
        <p className="mt-4 text-sm text-brand-muted">Last updated December 29, 2026</p>

        <p className={body}>
          This website, toyintofade.com, is the professional site of Prof. Toyin Tofade. This page explains what
          information the site collects, why, and what happens to it.
        </p>

        <h2 className={heading}>Information you send through the forms</h2>
        <p className={body}>
          The site has three forms. You choose what to send; nothing is collected until you press submit.
        </p>
        <ul className={`${body} list-disc space-y-2 pl-6`}>
          <li>
            <strong>Work With Me:</strong> your name, email, title and organization, the type of engagement you are
            interested in, your timeline and budget, how you heard about Prof. Tofade, and your message.
          </li>
          <li>
            <strong>Speaker Request:</strong> your name, email and phone number, plus details of your event such as
            its name, date, location, audience size, topic, engagement type and honorarium.
          </li>
          <li>
            <strong>Share a Review:</strong> your first name and last initial, email, title and organization, your
            location, your review, how you would like to be credited, and whether you agree to the review being
            published.
          </li>
        </ul>
        <p className={body}>
          This information is used only to respond to your inquiry, plan an engagement, or, for reviews you have agreed
          to publish, show your review on the site with the credit you chose. It is not sold, rented or used for
          advertising.
        </p>

        <h2 className={heading}>Who processes form submissions</h2>
        <p className={body}>
          Form submissions are delivered by{" "}
          <a href="https://formspree.io/legal/privacy-policy" target="_blank" rel="noopener noreferrer" className={link}>
            Formspree
          </a>
          , which forwards them by email and stores them on its servers in the United States. Formspree handles this
          information under its own privacy policy.
        </p>

        <h2 className={heading}>Visit statistics, without cookies</h2>
        <p className={body}>
          The site uses{" "}
          <a
            href="https://www.cloudflare.com/web-analytics/"
            target="_blank"
            rel="noopener noreferrer"
            className={link}
          >
            Cloudflare Web Analytics
          </a>{" "}
          to count visits and see which pages are read. It does not use cookies, does not store anything in your
          browser, and does not track you across other websites. It records general information such as the page
          visited, the referring site, and your browser and country.
        </p>
        <p className={body}>
          The site does not use advertising or social media tracking, so there is no cookie banner. Links to LinkedIn,
          YouTube and other sites are plain links; those sites&apos; own policies apply once you visit them.
        </p>

        <h2 className={heading}>Hosting</h2>
        <p className={body}>
          The site is hosted on GitHub Pages. Like most web hosts, GitHub may log technical details such as your IP
          address when you load a page, to keep the service secure.
        </p>

        <h2 className={heading}>Your choices</h2>
        <p className={body}>
          You can ask to see, correct or delete information you have sent through the site, or ask for a published
          review to be removed, by emailing{" "}
          <a href="mailto:toyin@toyintofade.com" className={link}>
            toyin@toyintofade.com
          </a>
          .
        </p>

        <h2 className={heading}>Changes</h2>
        <p className={body}>
          If this policy changes, the updated version will be posted on this page with a new date.
        </p>
      </article>
      <Footer />
    </main>
  )
}
