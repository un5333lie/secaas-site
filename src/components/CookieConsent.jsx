import { useEffect, useRef } from 'react'
import { useMatch } from 'react-router-dom'
import * as CookieConsent from 'vanilla-cookieconsent'
import 'vanilla-cookieconsent/dist/cookieconsent.css'

export default function CookieConsentBanner() {
  const onPrivacyPage = Boolean(useMatch('/privacy'))
  const ready = useRef(null)

  useEffect(() => {
    ready.current ??= CookieConsent.run({
      autoShow: false,
      revision: 1,
      guiOptions: {
        consentModal: { layout: 'box', position: 'bottom right' },
        preferencesModal: { layout: 'box' },
      },
      categories: {
        necessary: { enabled: true, readOnly: true },
        functional: { enabled: false },
        analytics: { enabled: false },
        marketing: { enabled: false },
      },
      language: {
        default: 'en',
        translations: {
          en: {
            consentModal: {
              title: 'We use cookies',
              description:
                'SeelieSec uses cookies for site functionality and — with your consent — analytics. ' +
                'See our <a href="/privacy">Privacy Policy</a>.',
              acceptAllBtn: 'Accept all',
              acceptNecessaryBtn: 'Reject all',
              showPreferencesBtn: 'Manage preferences',
            },
            preferencesModal: {
              title: 'Cookie preferences',
              acceptAllBtn: 'Accept all',
              acceptNecessaryBtn: 'Reject all',
              savePreferencesBtn: 'Save preferences',
              sections: [
                {
                  title: 'Strictly necessary',
                  description: 'Required for authentication and core site functionality. Cannot be disabled.',
                  linkedCategory: 'necessary',
                },
                {
                  title: 'Functional',
                  description: 'Remembers your preferences across visits.',
                  linkedCategory: 'functional',
                },
                {
                  title: 'Analytics',
                  description: 'Helps us understand how visitors use the site. Data is anonymised.',
                  linkedCategory: 'analytics',
                },
                {
                  title: 'Marketing',
                  description: 'Used to show relevant content. Requires explicit opt-in.',
                  linkedCategory: 'marketing',
                },
                {
                  title: 'More information',
                  description:
                    'Read our <a href="/privacy">Privacy Policy</a> or email <a href="mailto:Hello@seeliesecurity.ai">Hello@seeliesecurity.ai</a> with questions.',
                },
              ],
            },
          },
        },
      },
    })
  }, [])

  // Let visitors read the notice before making a choice, including on small screens.
  useEffect(() => {
    let active = true
    ready.current.then(() => {
      if (!active) return
      if (onPrivacyPage) CookieConsent.hide()
      else if (!CookieConsent.validConsent()) CookieConsent.show(true)
    })
    return () => { active = false }
  }, [onPrivacyPage])

  return null
}
