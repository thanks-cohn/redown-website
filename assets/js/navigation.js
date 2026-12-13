(() => {
  const menuButton = document.querySelector(".menu-toggle");
  const nav = document.querySelector("#primary-nav");
  if (menuButton && nav) {
    menuButton.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      menuButton.setAttribute("aria-expanded", String(open));
      menuButton.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
    });
    nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
      nav.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Open navigation");
    }));
  }

  // One measured sticky-header reference for native anchor navigation.
  const header = document.querySelector(".site-header");
  if (header) {
    const syncHeader = () => document.documentElement.style.setProperty("--redown-header-height", Math.ceil(header.getBoundingClientRect().height) + "px");
    syncHeader();
    if ("ResizeObserver" in window) new ResizeObserver(syncHeader).observe(header);
    else window.addEventListener("resize", syncHeader, {passive:true});
    const isHomeAnchor = target => target && target.matches(".premium-home section[id]");
    const getTarget = () => document.getElementById(location.hash.slice(1));
    const alignInitialHash = () => {
      const target = getTarget();
      if (isHomeAnchor(target)) {
        syncHeader();
        target.scrollIntoView({block:"start", behavior:"instant"});
      }
    };
    // Handle same-page section links explicitly, including repeat clicks.
    document.addEventListener("click", event => {
      if (event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      const link = event.target.closest?.("a[href]");
      if (!link || link.hasAttribute("download") || (link.target && link.target !== "_self")) return;
      const url = new URL(link.href, location.href);
      if (url.origin !== location.origin || url.pathname !== location.pathname || !url.hash) return;
      const target = document.getElementById(url.hash.slice(1));
      if (!isHomeAnchor(target)) return;
      event.preventDefault();
      if (location.hash !== url.hash) history.pushState(null, "", location.pathname + location.search + url.hash);
      syncHeader();
      target.scrollIntoView({block:"start", behavior:matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth"});
    });
    window.addEventListener("hashchange", alignInitialHash);
    if (isHomeAnchor(getTarget())) {
      if (document.readyState === "complete") alignInitialHash();
      else window.addEventListener("load", alignInitialHash, {once:true});
    }
  }
  const year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());
  const tabs = [...document.querySelectorAll('[data-tab]')];
  if (tabs.length) {
    const tablist = document.querySelector('[data-feature-tabs]');
    tablist.setAttribute('role','tablist');
    const select = (id,focus=false) => {
      const active = tabs.find(t=>t.dataset.tab===id) || tabs[0];
      for (const tab of tabs) {
        const selected = tab===active, panel = document.getElementById(tab.dataset.tab);
        tab.setAttribute('role','tab'); tab.id='tab-'+tab.dataset.tab; tab.setAttribute('aria-controls',panel.id); tab.setAttribute('aria-selected',String(selected)); tab.tabIndex=selected?0:-1;
        panel.setAttribute('role','tabpanel');panel.setAttribute('aria-labelledby',tab.id);panel.hidden=!selected;
      }
      if(focus)active.focus();
    };
    select(location.hash.slice(1));
    tabs.forEach((tab,i)=>{
      tab.addEventListener('click',event=>{event.preventDefault();history.replaceState(null,'','#'+tab.dataset.tab);select(tab.dataset.tab);});
      tab.addEventListener('keydown',event=>{const n=event.key==='ArrowRight'?(i+1)%tabs.length:event.key==='ArrowLeft'?(i+tabs.length-1)%tabs.length:event.key==='Home'?0:event.key==='End'?tabs.length-1:-1;if(n<0)return;event.preventDefault();history.replaceState(null,'','#'+tabs[n].dataset.tab);select(tabs[n].dataset.tab,true);});
    });
    window.addEventListener('hashchange',()=>select(location.hash.slice(1)));
  }
  const cards = [...document.querySelectorAll(".gallery-card[data-gallery]")];
  const dialog = document.querySelector("#gallery-dialog");
  if (!cards.length || !dialog || !("showModal" in dialog)) return;
  const preview = document.querySelector("#dialog-preview");
  const count = document.querySelector("#gallery-count");
  const close = document.querySelector(".dialog-close");
  const prev = document.querySelector("#gallery-prev");
  const next = document.querySelector("#gallery-next");
  let current = 0;
  let opener = null;
  const show = index => {
    current = (index + cards.length) % cards.length;
    const source = cards[current];
    preview.replaceChildren(source.querySelector(".artboard").cloneNode(true), source.querySelector(".gallery-meta").cloneNode(true));
    count.textContent = (current + 1) + " / " + cards.length;
  };
  const launch = i => {
    opener = cards[i];
    show(i);
    dialog.showModal();
    close.focus();
  };
  cards.forEach((card, i) => card.addEventListener("click", () => launch(i)));
  prev.addEventListener("click", () => show(current - 1));
  next.addEventListener("click", () => show(current + 1));
  close.addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", e => { if (e.target === dialog) dialog.close(); });
  dialog.addEventListener("keydown", e => {
    if (e.key === "ArrowLeft") { e.preventDefault(); show(current - 1); }
    if (e.key === "ArrowRight") { e.preventDefault(); show(current + 1); }
  });
  dialog.addEventListener("close", () => opener?.focus());
})();
