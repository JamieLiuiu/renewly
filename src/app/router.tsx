import { useRoutePath } from "@/app/navigation"

import { HomePage } from "@/pages/home"
import { SettingsPage } from "@/pages/settings"
import { StatsPage } from "@/pages/stats"
import { SubscriptionDetailPage } from "@/pages/subscription-detail"
import { SubscriptionEditPage } from "@/pages/subscription-edit"
import { SubscriptionFormPage } from "@/pages/subscription-form"
import { SubscriptionLibraryPage } from "@/pages/subscription-library"

function resolveRoute(pathname: string) {
  if (pathname === "/") {
    return <HomePage />
  }

  if (pathname === "/subscriptions/library") {
    return <SubscriptionLibraryPage />
  }

  if (pathname === "/subscriptions/new") {
    return <SubscriptionFormPage />
  }

  const editMatch = pathname.match(/^\/subscriptions\/([A-Za-z0-9-_]+)\/edit$/)
  if (editMatch) {
    return <SubscriptionEditPage subscriptionId={editMatch[1]} />
  }

  const detailMatch = pathname.match(/^\/subscriptions\/([A-Za-z0-9-_]+)$/)
  if (detailMatch) {
    return <SubscriptionDetailPage subscriptionId={detailMatch[1]} />
  }

  if (pathname === "/stats") {
    return <StatsPage />
  }

  if (pathname === "/settings") {
    return <SettingsPage />
  }

  return <HomePage />
}

export function AppRouter() {
  const pathname = useRoutePath()

  return resolveRoute(pathname)
}
