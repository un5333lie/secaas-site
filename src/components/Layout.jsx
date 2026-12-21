import { useLayoutEffect } from 'react'
import { Outlet, useLocation, useNavigationType } from 'react-router-dom'
import Header from './Header'
import Footer from './Footer'
import CookieConsentBanner from './CookieConsent'

export default function Layout() {
  const location = useLocation()
  const navigationType = useNavigationType()

  useLayoutEffect(() => {
    if (navigationType !== 'POP' && !location.hash && !location.state?.preserveScroll) {
      window.scrollTo({ top: 0, behavior: 'instant' })
    }
  }, [location, navigationType])

  return (
    <div className="min-h-screen flex flex-col">
      <CookieConsentBanner />
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}
