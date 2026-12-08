/**
 * PIAMO LIFTING Co.,Ltd. - 2차 보고용 스크립트 (Report v2)
 * - 우측 아코디언 드로어, 4슬라이드 히어로 전환, 연혁/기업정보 탭, 문의 유형 선택 및 기본 검증
 */
(function () {
  "use strict";

  document.addEventListener("DOMContentLoaded", () => {
    /* 1. Right-Slide Accordion Drawer */
    const drawer = document.getElementById("site-drawer");
    const openBtn = document.getElementById("menu-open-btn");
    if (drawer && openBtn) {
      const openDrawer = () => {
        drawer.classList.add("is-open");
        drawer.setAttribute("aria-hidden", "false");
        openBtn.setAttribute("aria-expanded", "true");
        document.body.classList.add("is-locked");
      };
      const closeDrawer = () => {
        drawer.classList.remove("is-open");
        drawer.setAttribute("aria-hidden", "true");
        openBtn.setAttribute("aria-expanded", "false");
        document.body.classList.remove("is-locked");
      };
      openBtn.addEventListener("click", openDrawer);
      drawer.querySelectorAll("[data-drawer-close]").forEach((el) => {
        el.addEventListener("click", closeDrawer);
      });

      const accItems = drawer.querySelectorAll("[data-acc-item]");
      accItems.forEach((item) => {
        const trigger = item.querySelector("[data-acc-trigger]");
        if (!trigger) return;
        trigger.addEventListener("click", () => {
          const willOpen = !item.classList.contains("is-open");
          accItems.forEach((other) => {
            const otherBtn = other.querySelector("[data-acc-trigger]");
            const active = other === item && willOpen;
            other.classList.toggle("is-open", active);
            if (otherBtn) otherBtn.setAttribute("aria-expanded", String(active));
          });
        });
      });

      window.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && drawer.classList.contains("is-open")) {
          closeDrawer();
        }
      });
    }

    /* 2. Hero 4-Slide Banner */
    const slides = Array.from(document.querySelectorAll("[data-hero-slide]"));
    const dots = Array.from(document.querySelectorAll("[data-hero-dot]"));
    const prevBtn = document.getElementById("hero-prev");
    const nextBtn = document.getElementById("hero-next");
    if (slides.length) {
      let current = 0;
      const showSlide = (idx) => {
        current = (idx + slides.length) % slides.length;
        slides.forEach((s, i) => {
          const active = i === current;
          s.hidden = !active;
          s.classList.toggle("is-active", active);
        });
        dots.forEach((d, i) => d.classList.toggle("is-active", i === current));
      };
      if (prevBtn) prevBtn.addEventListener("click", () => showSlide(current - 1));
      if (nextBtn) nextBtn.addEventListener("click", () => showSlide(current + 1));
      dots.forEach((d, i) => d.addEventListener("click", () => showSlide(i)));
    }

    /* 3. CEO History Period Tabs */
    const hTabs = document.querySelectorAll("[data-history-tab]");
    const hPanels = document.querySelectorAll("[data-history-panel]");
    hTabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        const key = tab.getAttribute("data-history-tab");
        hTabs.forEach((t) => {
          const active = t === tab;
          t.classList.toggle("is-active", active);
          t.setAttribute("aria-selected", String(active));
        });
        hPanels.forEach((p) => {
          p.hidden = p.getAttribute("data-history-panel") !== key;
        });
      });
    });

    /* 4. Company Info Tabs */
    const cTabs = document.querySelectorAll("[data-company-tab]");
    const cPanels = document.querySelectorAll("[data-company-panel]");
    cTabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        const key = tab.getAttribute("data-company-tab");
        cTabs.forEach((t) => {
          const active = t === tab;
          t.classList.toggle("is-active", active);
          t.setAttribute("aria-selected", String(active));
        });
        cPanels.forEach((p) => {
          p.hidden = p.getAttribute("data-company-panel") !== key;
        });
      });
    });

    /* 5. Inquiry Type Selector & Form Validation */
    const typeBtns = document.querySelectorAll("[data-inquiry-type]");
    typeBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        typeBtns.forEach((b) => b.classList.toggle("is-active", b === btn));
      });
    });

    const form = document.getElementById("contact-form");
    const feedback = document.getElementById("contact-feedback");
    if (form && feedback) {
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const agree = document.getElementById("inq-agree");
        if (!form.checkValidity() || (agree && !agree.checked)) {
          feedback.textContent = "Please complete all required fields and agree to the Privacy Policy.";
          feedback.hidden = false;
          return;
        }
        feedback.textContent = "Inquiry submitted (v2 preview confirmation — backend API hook ready).";
        feedback.hidden = false;
        form.reset();
      });
    }

    /* 6. Bottom Toast Guidance for Pending Sub-Pages & Unfinished VIEW MORE Buttons */
    let toastEl = document.getElementById("piamo-toast");
    if (!toastEl) {
      toastEl = document.createElement("div");
      toastEl.id = "piamo-toast";
      toastEl.className = "piamo-toast";
      toastEl.setAttribute("role", "status");
      toastEl.setAttribute("aria-live", "polite");
      document.body.appendChild(toastEl);
    }

    let toastTimer = null;
    const showPendingToast = (message) => {
      toastEl.textContent =
        message || "상세 페이지는 시안 확정 일정에 맞춰 순차 오픈 예정입니다.";
      toastEl.classList.add("is-visible");
      if (toastTimer) window.clearTimeout(toastTimer);
      toastTimer = window.setTimeout(() => {
        toastEl.classList.remove("is-visible");
      }, 2800);
    };

    document.querySelectorAll("[data-toast-pending]").forEach((el) => {
      el.addEventListener("click", (e) => {
        e.preventDefault();
        if (drawer && drawer.classList.contains("is-open")) {
          drawer.classList.remove("is-open");
          drawer.setAttribute("aria-hidden", "true");
          if (openBtn) openBtn.setAttribute("aria-expanded", "false");
          document.body.classList.remove("is-locked");
        }
        showPendingToast();
      });
    });

    /* 7. Sub-Page Right Chapter Nav Scroll-Spy */
    const quickNavItems = Array.from(document.querySelectorAll(".sub-quick-nav__item"));
    if (quickNavItems.length) {
      const pairs = quickNavItems
        .map((item) => {
          const href = item.getAttribute("href") || "";
          const target = href.startsWith("#") ? document.querySelector(href) : null;
          return { item, target };
        })
        .filter((p) => p.target);

      const updateActive = () => {
        const scrollY = window.scrollY + 200;
        let currentPair = pairs[0];
        for (const p of pairs) {
          if (p.target.offsetTop <= scrollY) currentPair = p;
        }
        if (currentPair) {
          quickNavItems.forEach((el) =>
            el.classList.toggle("is-active", el === currentPair.item)
          );
        }
      };

      window.addEventListener("scroll", updateActive, { passive: true });
      updateActive();
    }
  });
})();
