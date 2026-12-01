import { lazy, Suspense } from 'react'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { HomeAbout } from './components/home/HomeAbout'
import { HomeCapabilities } from './components/home/HomeCapabilities'
import { HomePlatform } from './components/home/HomePlatform'
import { HomeDeployment } from './components/home/HomeDeployment'
import { HomeInAction } from './components/home/HomeInAction'
import { HomeIndustries } from './components/home/HomeIndustries'
import { HomeWhy } from './components/home/HomeWhy'
import { HomeApproach } from './components/home/HomeApproach'
import { HomeFinalCta } from './components/home/HomeFinalCta'
import { AuditCta } from './components/AuditCta'
import { Footer } from './components/Footer'
import { PageSeo } from './components/PageSeo'
import { AGENTS_HUB_PATH, agentItems, getAgentByPath } from './data/agents'
import { BUSINESS_NETWORKING_EVENT_PATH } from './data/events'
import { getServiceKeyFromPath, resolveServicePathname } from './data/content'
import { SOLUTIONS_HUB_PATH, solutionItems, getSolutionByPath } from './data/solutions'
import { useLanguage } from './i18n'
import { canonicalizePath } from './lib/seo'
import './home.css'

const AboutPage = lazy(() =>
  import('./pages/AboutPage').then((m) => ({ default: m.AboutPage })),
)
const ContactPage = lazy(() =>
  import('./pages/ContactPage').then((m) => ({ default: m.ContactPage })),
)
const EventNetworkingPage = lazy(() =>
  import('./pages/EventNetworkingPage').then((m) => ({ default: m.EventNetworkingPage })),
)
const ServicePage = lazy(() =>
  import('./pages/ServicePage').then((m) => ({ default: m.ServicePage })),
)
const AiTrainingPage = lazy(() =>
  import('./pages/AiTrainingPage').then((m) => ({ default: m.AiTrainingPage })),
)
const CatalogHubPage = lazy(() =>
  import('./pages/CatalogHubPage').then((m) => ({ default: m.CatalogHubPage })),
)
const CatalogDetailPage = lazy(() =>
  import('./pages/CatalogDetailPage').then((m) => ({ default: m.CatalogDetailPage })),
)
const PrivateAiPlatformPage = lazy(() =>
  import('./pages/PrivateAiPlatformPage').then((m) => ({ default: m.PrivateAiPlatformPage })),
)
const NotFoundPage = lazy(() =>
  import('./pages/NotFoundPage').then((m) => ({ default: m.NotFoundPage })),
)

const PLATFORM_PATH = '/private-ai-platform'

const KNOWN_PATHS = new Set([
  '/',
  '/about',
  '/contact',
  BUSINESS_NETWORKING_EVENT_PATH,
  '/ai-training',
  '/ai-capabilities/private-ai-agents',
  '/ai-capabilities/operations-automation',
  PLATFORM_PATH,
  SOLUTIONS_HUB_PATH,
  AGENTS_HUB_PATH,
  ...solutionItems.map((item) => item.path),
  ...agentItems.map((item) => item.path),
])

function HomePage() {
  const { t } = useLanguage()

  return (
    <>
      <PageSeo
        title={t('home.meta.title')}
        description={t('home.meta.description')}
        path="/"
      />
      <main>
        <Hero />
        <HomeCapabilities />
        <HomeAbout />
        <HomePlatform />
        <HomeDeployment />
        <HomeInAction />
        <HomeIndustries />
        <HomeApproach />
        <HomeWhy />
        <HomeFinalCta />
      </main>
    </>
  )
}

function RouteFallback() {
  return <div className="min-h-[50vh]" aria-hidden="true" />
}

export default function App() {
  const incoming = window.location.pathname
  const stripped = canonicalizePath(incoming)
  const pathname = resolveServicePathname(stripped)

  // Keep the address bar on the canonical path (no trailing slash / legacy aliases).
  // Server-side 301s handle crawlers; this keeps client navigations consistent.
  if (pathname !== incoming) {
    window.history.replaceState(
      null,
      '',
      `${pathname}${window.location.search}${window.location.hash}`,
    )
  }

  const isHomePage = pathname === '/'
  const isAboutPage = pathname === '/about'
  const isContactPage = pathname === '/contact'
  const isEventNetworkingPage = pathname === BUSINESS_NETWORKING_EVENT_PATH
  const isSolutionsHub = pathname === SOLUTIONS_HUB_PATH
  const isAgentsHub = pathname === AGENTS_HUB_PATH
  const isPlatformPage = pathname === PLATFORM_PATH
  const solutionId = getSolutionByPath(pathname)
  const agentId = getAgentByPath(pathname)
  const serviceKey = getServiceKeyFromPath(pathname)
  const isServicePage = Boolean(serviceKey)
  const isCatalogPage =
    isSolutionsHub || isAgentsHub || isPlatformPage || Boolean(solutionId) || Boolean(agentId)
  const isNotFound = !KNOWN_PATHS.has(pathname) && !isServicePage

  return (
    <div className="min-h-screen bg-brand-bg text-brand-text antialiased">
      <Header
        overlay={
          isNotFound ||
          isAboutPage ||
          isContactPage ||
          isEventNetworkingPage ||
          isServicePage ||
          isCatalogPage
        }
      />
      <Suspense fallback={<RouteFallback />}>
        {isAboutPage ? (
          <AboutPage />
        ) : isContactPage ? (
          <ContactPage />
        ) : isEventNetworkingPage ? (
          <EventNetworkingPage />
        ) : isPlatformPage ? (
          <PrivateAiPlatformPage />
        ) : isSolutionsHub ? (
          <CatalogHubPage kind="solutions" items={solutionItems} hubPath={SOLUTIONS_HUB_PATH} />
        ) : isAgentsHub ? (
          <CatalogHubPage kind="agents" items={agentItems} hubPath={AGENTS_HUB_PATH} />
        ) : solutionId ? (
          <CatalogDetailPage
            kind="solutions"
            id={solutionId}
            hubPath={SOLUTIONS_HUB_PATH}
            path={pathname}
          />
        ) : agentId ? (
          <CatalogDetailPage
            kind="agents"
            id={agentId}
            hubPath={AGENTS_HUB_PATH}
            path={pathname}
          />
        ) : serviceKey === 'training' ? (
          <AiTrainingPage />
        ) : isServicePage && serviceKey ? (
          <ServicePage service={serviceKey} />
        ) : isNotFound ? (
          <NotFoundPage />
        ) : (
          <HomePage />
        )}
      </Suspense>
      {!isHomePage &&
        !isContactPage &&
        !isServicePage &&
        !isEventNetworkingPage &&
        !isCatalogPage &&
        !isNotFound && <AuditCta />}
      <Footer />
    </div>
  )
}
