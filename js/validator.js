(function () {
  const form = document.getElementById("contact-form");
  const statusEl = document.getElementById("contact-status");
  if (!statusEl) return;

  if (new URLSearchParams(window.location.search).get("sent") === "1") {
    statusEl.textContent = "Thank you! Your message has been sent. We'll get back to you soon.";
    statusEl.className = "small text-center mt-2 text-success";
    if (form) form.reset();
    history.replaceState(null, "", window.location.pathname + "#contact");
  }
})();
