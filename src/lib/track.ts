/**
 * Google Analytics events. Names:
 *   generate_lead     the contact form was delivered (key event in GA4)
 *   template_request  the free templates were requested
 *   waitlist_join     a signup for the course waitlist
 *   email_click       a click on an email address
 *   calculator_use    the first input in a calculator, once per calculator and page view
 * Never pass what the visitor typed: no name, email, phone or message.
 */
type EventName = "generate_lead" | "template_request" | "waitlist_join" | "email_click" | "calculator_use";

export function track(name: EventName, params: Record<string, string> = {}) {
  window.gtag?.("event", name, params);
}

/** Events that need no code in the components. Returns a cleanup function. */
export function trackPageActions() {
  const used = new WeakSet<Element>();
  const onClick = (e: MouseEvent) => {
    if (e.target instanceof Element && e.target.closest('a[href^="mailto:"]')) track("email_click");
  };
  const onInput = (e: Event) => {
    const box = e.target instanceof Element ? e.target.closest("[data-calculator]") : null;
    if (!box || used.has(box)) return;
    used.add(box);
    track("calculator_use", { calculator: box.getAttribute("data-calculator") ?? "" });
  };
  document.addEventListener("click", onClick);
  document.addEventListener("input", onInput);
  return () => {
    document.removeEventListener("click", onClick);
    document.removeEventListener("input", onInput);
  };
}
