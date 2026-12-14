(() => {
  "use strict";
  const WEB_APP_URL = "PASTE_YOUR_GOOGLE_APPS_SCRIPT_WEB_APP_URL_HERE";
  const leadForm = document.getElementById("leadForm");
  if (!leadForm) return;

  const trap = document.createElement("div");
  trap.setAttribute("aria-hidden", "true");
  trap.style.cssText = "position:absolute;left:-10000px;width:1px;height:1px;overflow:hidden";
  trap.innerHTML = '<label>Leave this empty<input type="text" name="website" tabindex="-1" autocomplete="off"></label>';
  leadForm.appendChild(trap);

  leadForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    event.stopImmediatePropagation();
    if (!leadForm.reportValidity()) return;

    const message = document.getElementById("formMessage");
    const button = leadForm.querySelector('button[type="submit"]');
    if (!WEB_APP_URL.startsWith("https://script.google.com/macros/s/") || !WEB_APP_URL.endsWith("/exec")) {
      message.textContent = "Your details are valid, but the Google Sheets and email connection still needs its one-time setup. Your details have NOT been sent.";
      message.style.color = "#b45309";
      return;
    }
    if (button.dataset.busy === "true") return;
    button.dataset.busy = "true";
    button.disabled = true;
    message.textContent = "Submitting your enquiry securely…";
    message.style.color = "#2469a8";

    const values = Object.fromEntries(new FormData(leadForm).entries());
    values.consent = Boolean(leadForm.querySelector('.consent input[type="checkbox"]')?.checked);
    values.audit_score = Number(document.getElementById("scoreNum")?.textContent || 0);
    values.audit_answers = (typeof questions !== "undefined" ? questions : []).map((q, i) => ({
      question: q.q,
      area: q.p,
      answer: answers[i] === 2 ? "Manual" : answers[i] === 1 ? "Partly automated" : "Automated",
      score: answers[i]
    }));

    const frameName = "lead_submit_" + Date.now();
    const frame = document.createElement("iframe");
    frame.name = frameName;
    frame.title = "Enquiry submission";
    frame.style.display = "none";
    const sendForm = document.createElement("form");
    sendForm.method = "POST";
    sendForm.action = WEB_APP_URL;
    sendForm.target = frameName;
    sendForm.style.display = "none";
    const payload = document.createElement("input");
    payload.type = "hidden";
    payload.name = "payload";
    payload.value = JSON.stringify(values);
    sendForm.appendChild(payload);

    let started = false;
    let completed = false;
    frame.addEventListener("load", () => {
      if (!started || completed) return;
      completed = true;
      message.textContent = "Thank you. Your enquiry has been submitted. A notification will be sent to the website owner.";
      message.style.color = "#16783d";
      leadForm.reset();
      button.disabled = false;
      button.dataset.busy = "false";
      window.setTimeout(() => { frame.remove(); sendForm.remove(); }, 1000);
    });
    document.body.appendChild(frame);
    document.body.appendChild(sendForm);
    await new Promise(resolve => frame.addEventListener("load", resolve, { once: true }));
    started = true;
    sendForm.submit();
    window.setTimeout(() => {
      if (completed) return;
      message.textContent = "The submission is taking longer than expected. Please check your connection before trying again.";
      message.style.color = "#b45309";
      button.disabled = false;
      button.dataset.busy = "false";
      frame.remove();
      sendForm.remove();
    }, 20000);
  }, true);
})();
