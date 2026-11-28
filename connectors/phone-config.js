
/**
 * NCIC Phone Configuration
 *
 * To activate the phone CTA:
 * 1. Enter the real US phone number in international format.
 * 2. Update displayNumber.
 * 3. Set enabled to true.
 *
 * Keep enabled false while using the placeholder.
 */

window.NCIC_PHONE_CONFIG = {
  number: "",
  displayNumber: "+1 XXX XXX XXXX",
  enabled: false
};

(function () {
  "use strict";

  const config = window.NCIC_PHONE_CONFIG;
  const link = document.getElementById("ncic-phone-cta");
  const display = document.getElementById("ncic-phone-display");

  if (!link || !display) {
    return;
  }

  const displayNumber = config.displayNumber || "+1 XXX XXX XXXX";
  const dialNumber = String(config.number || "").replace(/[^\d+]/g, "");
  const validUSNumber = /^\+1\d{10}$/.test(dialNumber);

  display.textContent = displayNumber;

  if (config.enabled === true && validUSNumber) {
    link.href = "tel:" + dialNumber;
    link.removeAttribute("aria-disabled");
    link.removeAttribute("tabindex");
    link.setAttribute("aria-label", "Call NCIC at " + displayNumber);

    // Google Ads click-to-call conversion tracking
    link.onclick = function () {
      if (typeof window.gtag_report_conversion === "function") {
        return window.gtag_report_conversion(link.href);
      }

      return true;
    };

  } else {
    link.removeAttribute("href");
    link.setAttribute("aria-disabled", "true");
    link.setAttribute("tabindex", "-1");
    link.setAttribute(
      "aria-label",
      "Phone number placeholder. Calling is not enabled."
    );
  }
})();
