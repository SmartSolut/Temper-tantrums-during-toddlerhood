(function () {
  "use strict";

  var root = document.documentElement;
  root.classList.add("js-ready");
  var isAr = (root.lang || "").toLowerCase().indexOf("ar") === 0;

  // Footer year
  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = String(new Date().getFullYear());
  });

  // ---------------------------------------------------------------------
  // Reading progress bar
  // ---------------------------------------------------------------------
  var prog = document.createElement("div");
  prog.className = "reading-progress";
  prog.setAttribute("aria-hidden", "true");
  var progFill = document.createElement("span");
  prog.appendChild(progFill);
  document.body.appendChild(prog);
  function updateProgress() {
    var h = document.documentElement.scrollHeight - window.innerHeight;
    var pct = h > 0 ? Math.min(100, Math.max(0, (window.scrollY / h) * 100)) : 0;
    progFill.style.width = pct + "%";
  }
  window.addEventListener("scroll", updateProgress, { passive: true });
  window.addEventListener("resize", updateProgress);
  updateProgress();

  // ---------------------------------------------------------------------
  // Scroll reveal (gentle fade/slide as sections enter the viewport)
  // ---------------------------------------------------------------------
  var revealEls = Array.prototype.slice.call(document.querySelectorAll("[data-reveal]"));
  if (revealEls.length) {
    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
      revealEls.forEach(function (el) { io.observe(el); });
    } else {
      revealEls.forEach(function (el) { el.classList.add("is-visible"); });
    }
  }

  // ---------------------------------------------------------------------
  // Text size control (persisted)
  // ---------------------------------------------------------------------
  var FONT_KEY = "tt-font-size";
  var size = 100;
  try {
    var saved = parseInt(localStorage.getItem(FONT_KEY), 10);
    if (!isNaN(saved) && saved >= 90 && saved <= 125) size = saved;
  } catch (e) { /* storage unavailable */ }
  function applyFont(v) { root.style.fontSize = v + "%"; }
  applyFont(size);
  document.querySelectorAll("[data-font-step]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var step = parseInt(btn.getAttribute("data-font-step"), 10) || 0;
      size = Math.min(125, Math.max(90, size + step * 5));
      applyFont(size);
      try { localStorage.setItem(FONT_KEY, String(size)); } catch (e) { /* ignore */ }
    });
  });

  // ---------------------------------------------------------------------
  // Back to top
  // ---------------------------------------------------------------------
  var toTop = document.querySelector(".to-top");
  if (toTop) {
    var onScroll = function () { toTop.hidden = window.scrollY < 500; };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    toTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // ---------------------------------------------------------------------
  // 5-step stepper (respond.html)
  // ---------------------------------------------------------------------
  document.querySelectorAll("[data-stepper]").forEach(function (wrap) {
    var panels = Array.prototype.slice.call(wrap.querySelectorAll(".step-panel"));
    if (panels.length < 2) return;
    var dotsWrap = wrap.querySelector(".stepper-dots");
    var dots = dotsWrap ? Array.prototype.slice.call(dotsWrap.querySelectorAll("[data-step-dot]")) : [];
    var prev = wrap.querySelector("[data-step-prev]");
    var next = wrap.querySelector("[data-step-next]");
    var nowEl = wrap.querySelector("[data-step-now]");
    var controls = wrap.querySelector(".stepper-controls");
    var bar = wrap.querySelector("[data-step-bar]");
    if (dotsWrap) dotsWrap.hidden = false;
    if (controls) controls.hidden = false;
    dots.forEach(function (d, n) {
      if (panels[n] && panels[n].id) d.setAttribute("aria-controls", panels[n].id);
    });
    var i = 0;
    function render(moveFocus) {
      panels.forEach(function (p, n) {
        p.classList.remove("is-active");
        if (n === i) {
          p.removeAttribute("hidden");
          void p.offsetWidth;
          p.classList.add("is-active");
        } else {
          p.setAttribute("hidden", "");
        }
      });
      dots.forEach(function (d, n) {
        d.classList.toggle("is-active", n === i);
        if (n === i) d.setAttribute("aria-current", "step");
        else d.removeAttribute("aria-current");
      });
      if (nowEl) nowEl.textContent = String(i + 1);
      if (bar) bar.style.width = (((i + 1) / panels.length) * 100) + "%";
      if (prev) prev.disabled = (i === 0);
      if (next) next.disabled = (i === panels.length - 1);
      if (moveFocus) {
        var head = panels[i].querySelector("h3") || panels[i];
        if (!head.hasAttribute("tabindex")) head.setAttribute("tabindex", "-1");
        head.focus();
      }
    }
    dots.forEach(function (d, n) {
      d.addEventListener("click", function () { i = n; render(true); });
    });
    if (prev) prev.addEventListener("click", function () { if (i > 0) { i--; render(true); } });
    if (next) next.addEventListener("click", function () { if (i < panels.length - 1) { i++; render(true); } });
    render(false);
  });

  // ---------------------------------------------------------------------
  // Prevention checklist (prevention.html)
  // ---------------------------------------------------------------------
  document.querySelectorAll("[data-checklist]").forEach(function (wrap) {
    var boxes = Array.prototype.slice.call(wrap.querySelectorAll("input[type=checkbox]"));
    var count = wrap.querySelector("[data-check-count]");
    var done = wrap.querySelector("[data-check-done]");
    function update() {
      var n = boxes.filter(function (b) { return b.checked; }).length;
      if (count) count.textContent = isAr
        ? "تم اختيار " + n + " من " + boxes.length
        : n + " of " + boxes.length + " checked";
      if (done) done.hidden = (n !== boxes.length);
      wrap.classList.toggle("is-complete", n === boxes.length);
    }
    boxes.forEach(function (b) { b.addEventListener("change", update); });
    update();
  });

  // ---------------------------------------------------------------------
  // Help quick self-check (help.html)
  // ---------------------------------------------------------------------
  document.querySelectorAll("[data-triage]").forEach(function (wrap) {
    var boxes = Array.prototype.slice.call(wrap.querySelectorAll("input[data-kind]"));
    var result = wrap.querySelector("[data-triage-result]");
    var reset = wrap.querySelector("[data-triage-reset]");
    if (!result) return;
    function update() {
      var urgent = 0, talk = 0;
      boxes.forEach(function (b) {
        if (!b.checked) return;
        if (b.getAttribute("data-kind") === "urgent") urgent++;
        else talk++;
      });
      if (!urgent && !talk) {
        result.hidden = true;
        result.className = "triage-result";
        result.innerHTML = "";
        return;
      }
      result.hidden = false;
      if (urgent) {
        result.className = "triage-result is-urgent";
        result.innerHTML = isAr
          ? '<h3><i class="bi bi-exclamation-octagon-fill me-2"></i>اطلبوا المساعدة العاجلة الآن</h3>' +
            "<p>تم تحديد علامة تحتاج إلى مساعدة فورية. في حال وجود خطر، أو إصابة، أو إغماء، أو فقدان للوعي، اطلبوا المساعدة العاجلة الآن. هذا التطبيق لا يغني عن المشورة الطبية.</p>"
          : '<h3><i class="bi bi-exclamation-octagon-fill me-2"></i>Seek urgent help now</h3>' +
            "<p>You ticked a sign that needs immediate help. In an emergency, or if your child is injured, faints, is unresponsive, or is in danger, get urgent help now. In Saudi Arabia, the emergency number is 911. This application does not replace medical advice.</p>";
      } else {
        result.className = "triage-result is-talk";
        result.innerHTML = isAr
          ? '<h3><i class="bi bi-chat-heart-fill me-2"></i>تحدّثوا مع ممرضة أو طبيب</h3>' +
            "<p>تم تحديد علامة تستحق المناقشة. الدعم المبكر يحافظ على سلامة الطفل والأسرة. يمكن تدوين هذه الملاحظات لعرضها في الزيارة القادمة لعيادة الطفل أو ممرضة المركز الصحي.</p>"
          : '<h3><i class="bi bi-chat-heart-fill me-2"></i>Talk with a nurse or doctor</h3>' +
            "<p>You ticked a sign worth discussing. Early support protects child and family wellbeing &mdash; bring these notes to your next visit.</p>";
      }
    }
    boxes.forEach(function (b) { b.addEventListener("change", update); });
    if (reset) {
      reset.addEventListener("click", function () {
        boxes.forEach(function (b) { b.checked = false; });
        update();
      });
    }
    update();
  });
})();
