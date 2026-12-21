import { showPreferences } from 'vanilla-cookieconsent'
import SEO from '../components/SEO'

export default function PrivacyPage() {
  return (
    <>
      <SEO
        title="Privacy Policy"
        description="How the SeelieSec SecaaS website handles visits, contact forms and cookie choices."
        path="/privacy"
      />
      <article className="mx-auto max-w-3xl px-6 pt-32 pb-24 sm:pt-40">
        <header className="border-b border-border-subtle pb-8">
          <h1 className="font-serif text-4xl text-text-heading sm:text-5xl">Privacy Policy</h1>
          <p className="mt-4 text-lg text-text-primary">
            This notice covers visits and inquiries on secaas.seeliesecurity.ai.
          </p>
        </header>
        <section className="mt-9">
          <h2 className="font-serif text-2xl text-text-heading">When you visit</h2>
          <p className="mt-3 leading-7">
            Vercel hosts this website and receives your IP address, the page you request
            and browser information to deliver the site.
          </p>
        </section>
        <section className="mt-9">
          <h2 className="font-serif text-2xl text-text-heading">Cookie choices</h2>
          <p className="mt-3 leading-7">
            A cookie remembers your choices in this browser. You can review or change
            your preferences for functional, analytics and marketing cookies at any time.
            Necessary cookies stay enabled.
          </p>
          <button
            type="button"
            className="mt-3 text-accent-green-light underline underline-offset-4"
            onClick={() => showPreferences()}
          >
            Manage cookie preferences
          </button>
        </section>
        <section className="mt-9">
          <h2 className="font-serif text-2xl text-text-heading">When you contact us</h2>
          <p className="mt-3 leading-7">
            Our form sends your name, email address, message and any company, size or
            service details you provide through{' '}
            <a className="text-accent-green-light underline underline-offset-4" href="https://formspree.io/legal/privacy-policy/">Formspree</a>.
            We use this information to respond to your inquiry.
          </p>
          <p className="mt-4 leading-7">
            To limit spam, the form stores the times of recent submission attempts in
            your browser’s session storage. This check uses timestamps only.
          </p>
        </section>
        <section className="mt-9">
          <h2 className="font-serif text-2xl text-text-heading">Privacy questions</h2>
          <p className="mt-3 leading-7">
            For questions about this site or information you submitted, email{' '}
            <a href="mailto:Hello@seeliesecurity.ai" className="text-accent-green-light underline underline-offset-4">Hello@seeliesecurity.ai</a>.
          </p>
        </section>
      </article>
    </>
  )
}
