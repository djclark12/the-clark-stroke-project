type AnalyticsEvent =
  | "resource_search_performed"
  | "resource_filter_used"
  | "resource_external_link_selected"
  | "newsletter_signup_completed"
  | "contact_form_completed"
  | "volunteer_form_completed"
  | "resource_suggested"
  | "guide_printed";

interface AnalyticsPayload {
  category?: string;
  count?: number;
}

export function recordAnalyticsEvent(
  eventName: AnalyticsEvent,
  payload: AnalyticsPayload = {},
) {
  if (typeof window === "undefined") return;
  const browserWindow = window as Window & { doNotTrack?: string };
  if (navigator.doNotTrack === "1" || browserWindow.doNotTrack === "1") return;
  window.dispatchEvent(
    new CustomEvent("project-analytics", {
      detail: {
        eventName,
        payload,
      },
    }),
  );
}
