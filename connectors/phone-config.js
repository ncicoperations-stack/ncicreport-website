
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
  number: "+18885333159",
  displayNumber: "+1 888-533-3159",
  enabled: true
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
