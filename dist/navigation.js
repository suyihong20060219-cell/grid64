"use strict";

(() => {
  const home = document.getElementById("top");
  const archive = document.getElementById("archive");
  const more = document.getElementById("more");
  const bar = document.querySelector(".top");
  const tabs = [...bar.querySelectorAll("nav a")];
  const filter = document.getElementById("filter-trigger");
  const archiveNext = archive.querySelector('.archive-next a');

  if (archiveNext && "IntersectionObserver" in window) {
    const archiveNextObserver = new IntersectionObserver(([entry]) => {
      archiveNext.classList.toggle("is-in-view", entry.intersectionRatio >= 0.6);
    }, {threshold:0.6});
    archiveNextObserver.observe(archiveNext);
  }

  let activeDestination;

  function setCurrent() {
    const archiveReached = archive.getBoundingClientRect().top <= bar.offsetHeight + 2;
    const current = more.hidden ? (archiveReached ? "#archive" : "#top") : "#more";
    if (current === activeDestination) return;
    activeDestination = current;
    for (const link of tabs) {
      if (link.hash === current) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    }
  }

  function closeFilters() {
    document.getElementById("archive-filter-panel").hidden = true;
    filter.setAttribute("aria-expanded", "false");
  }

  function followDestination(initial = false) {
    const fragment = location.hash.slice(1);
    const anchor = document.getElementById(fragment);
    const showMore = Boolean(anchor && more.contains(anchor));
    const changedView = showMore === more.hidden;
    home.hidden = archive.hidden = showMore;
    more.hidden = !showMore;

    if (changedView || fragment === "archive") closeFilters();
    if (initial || changedView) {
      if (anchor && fragment !== "top") anchor.scrollIntoView({behavior:"instant"});
      else if (fragment.startsWith("record=")) archive.scrollIntoView({behavior:"instant"});
      else if ((changedView && !fragment) || fragment === "top") window.scrollTo({top:0, behavior:"instant"});
    }
    if (!initial && changedView && fragment === "more") {
      document.getElementById("more-title").focus({preventScroll:true});
    }
    setCurrent();
  }

  let pending = false;
  window.addEventListener("scroll", () => {
    if (pending) return;
    pending = true;
    requestAnimationFrame(() => {
      pending = false;
      setCurrent();
    });
  }, {passive:true});
  window.addEventListener("resize", setCurrent);
  window.addEventListener("hashchange", () => followDestination());
  tabs.find(link => link.hash === "#archive").addEventListener("click", event => {
    if (!event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) closeFilters();
  });
  followDestination(true);
})();
