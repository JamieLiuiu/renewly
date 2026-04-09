import { useSyncExternalStore } from "react"

const ROUTE_EVENT = "renewly:route-change"

function subscribe(onStoreChange: () => void) {
  window.addEventListener("popstate", onStoreChange)
  window.addEventListener(ROUTE_EVENT, onStoreChange)

  return () => {
    window.removeEventListener("popstate", onStoreChange)
    window.removeEventListener(ROUTE_EVENT, onStoreChange)
  }
}

function getSnapshot() {
  return window.location.pathname
}

function getServerSnapshot() {
  return "/"
}

export function navigate(path: string) {
  if (window.location.pathname === path) return

  window.history.pushState({}, "", path)
  window.dispatchEvent(new Event(ROUTE_EVENT))
}

export function useRoutePath() {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)
}
