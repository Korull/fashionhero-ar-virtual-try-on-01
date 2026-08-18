import posthog, { type PostHog } from "posthog-js";

const POSTHOG_KEY =
  (import.meta.env["VITE_POSTHOG_KEY"] as string | undefined) ??
  "phc_nH4B3yG9hn4fa9P9PsEdcSCTYkSbCyfXHZxoKwqn5vy7";

const POSTHOG_HOST =
  (import.meta.env["VITE_POSTHOG_HOST"] as string | undefined) ??
  "https://eu.i.posthog.com";

let client: PostHog | null = null;

/** Initialise PostHog once, browser-only. Safe to call repeatedly. */
export function initAnalytics(): PostHog | null {
  if (typeof window === "undefined") return null;
  if (client) return client;

  client = posthog.init(POSTHOG_KEY, {
    api_host: POSTHOG_HOST,
    person_profiles: "identified_only",
    capture_pageview: false, // handled manually for TanStack Router SPA navigation
    capture_pageleave: true,
    defaults: "2025-05-24",
  }) as PostHog;

  return client;
}

/** Single entry point for tracking events from anywhere in the app. */
export function capture(
  event: string,
  properties?: Record<string, unknown>,
): void {
  if (typeof window === "undefined") return;
  initAnalytics();
  posthog.capture(event, properties);
}

/** Manual pageview, used on every TanStack Router navigation. */
export function capturePageview(url?: string): void {
  if (typeof window === "undefined") return;
  initAnalytics();
  posthog.capture("$pageview", {
    $current_url: url ?? window.location.href,
  });
}

export function identify(
  distinctId: string,
  properties?: Record<string, unknown>,
): void {
  if (typeof window === "undefined") return;
  initAnalytics();
  posthog.identify(distinctId, properties);
}

export function resetAnalytics(): void {
  if (typeof window === "undefined") return;
  posthog.reset();
}

export { posthog };
