"use strict";

/* =========================================================
   FLOWHUB SHARED FOOTER
   ========================================================= */

(function () {
  const footerHTML = `<footer id="flow-footer">
  <div class="flow-columns">
    <div class="flow-brand">
      <img
        src="/assets/images/flowtherapy-logo.png"
        alt="FlowTherapy Massage Co."
      />
      <p>FlowTherapy Massage Co.</p>
      <p>Discover the Rhythm <br class="rhythm-break">of Relaxation.</p>
    </div>

    <div>
      <h3>Quick Links</h3>
      <a href="/pages/client-forms.html">Client Forms</a>
      <a href="https://discoverflowtherapy.com/pages/flowmobile.html">FlowMobile</a>
      <a href="/pages/corporate-wellness.html">FlowChair Anywhere</a>
      <a href="/pages/private-events.html">Private Flow Events</a>
      <a href="/pages/for-the-people.html">FlowTherapy for the People</a>
    </div>

    <div>
      <h3>Contact</h3>
      <a href="tel:7373873569">737-387-FLOW (call or text)</a>
      <a href="fax:5122331764">512-233-1764 (fax)</a>
      <a href="mailto:hello@discoverflowtherapy.com">
        hello@discoverflowtherapy.com
      </a>
      <h3 class="payment-title">Accepted Payments</h3>
      <span>Cash &middot; Credit &amp; Debit Cards &middot; Venmo</span>
    </div>

    <div>
      <h3>Policies</h3>
      <a
        href="/pages/booking-cancellation.html"
      >Booking &amp; Cancellation</a>
      <a href="/index.html#respect-dialog">
  Respect Massage
</a>

<a href="/pages/privacy-policy.html">
  Online Privacy Policy
</a>

<a href="/index.html#accessibility-dialog">
  Accessibility
</a>
    </div>
  </div>

  <div class="flow-legal">
    <p>
      © <span id="footer-year">2026</span> FlowTherapy Massage Co.
      <span class="footer-divider">&nbsp; | &nbsp;</span> <span class="footer-motto">Better Bodywork Begins Here.</span>
    </p>

  </div>
</footer>`;

  function insertSharedLayout() {
    const headerTarget = document.getElementById("site-header");
    const footerTarget = document.getElementById("site-footer");



    if (footerTarget) {
      footerTarget.outerHTML = footerHTML;
      document.head.insertAdjacentHTML("beforeend",'<link rel="stylesheet" href="/assets/css/flow-footer.css">');
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", insertSharedLayout);
  } else {
    insertSharedLayout();
  }
  /* ===================================================
   MOBILE BODY-AREA SHORTCUT
   =================================================== */

const mobileBodyAreaButton = document.getElementById(
  "mobile-body-area-button",
);

const allBodyAreasSection = document.getElementById(
  "all-body-areas",
);

if (mobileBodyAreaButton && allBodyAreasSection) {
  mobileBodyAreaButton.addEventListener("click", () => {
    allBodyAreasSection.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  });

  const bodyAreaObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        mobileBodyAreaButton.classList.toggle(
          "is-hidden",
          entry.isIntersecting,
        );
      });
    },
    {
      threshold: 0.15,
    },
  );

  bodyAreaObserver.observe(allBodyAreasSection);
}
})();