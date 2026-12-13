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
  const year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());
  const tabs = [...document.querySelectorAll('[data-tab]')];
  if (tabs.length) {
    const tablist = document.querySelector('[data-feature-tabs]');
    tablist.setAttribute('role','tablist');
    const panels = [...document.querySelectorAll('[data-panel]')];
    const target = tab => tab.dataset.panelTarget || tab.dataset.tab;
    const select = (id,focus=false) => {
      const normalized = id==='mainstream' ? 'google' : /^r2-0[1-7]$/.test(id) ? 'cloudflare' : id;
      const active = tabs.find(t=>t.dataset.tab===normalized) || tabs[0];
      for (const tab of tabs) {
        const selected = tab===active;
        tab.setAttribute('role','tab'); tab.id='tab-'+tab.dataset.tab; tab.setAttribute('aria-controls',target(tab)); tab.setAttribute('aria-selected',String(selected)); tab.tabIndex=selected?0:-1;
      }
      for (const panel of panels) {
        const visible = panel.id===target(active);
        panel.setAttribute('role','tabpanel');
        panel.setAttribute('aria-labelledby',visible?active.id:tabs.find(t=>target(t)===panel.id).id);
        panel.hidden=!visible;
      }
      for (const intro of document.querySelectorAll('[data-provider-intro]')) {
        intro.hidden = intro.dataset.providerIntro !== active.dataset.tab;
      }
      if(focus)active.focus();
    };
    const navigateHash = () => {
      const id = location.hash.slice(1);
      select(id);
      if (/^r2-0[1-7]$/.test(id)) document.getElementById(id)?.scrollIntoView({block:'start',behavior:'instant'});
    };
    navigateHash();
    tabs.forEach((tab,i)=>{
      tab.addEventListener('click',event=>{event.preventDefault();history.replaceState(null,'','#'+tab.dataset.tab);select(tab.dataset.tab);});
      tab.addEventListener('keydown',event=>{const n=event.key==='ArrowRight'?(i+1)%tabs.length:event.key==='ArrowLeft'?(i+tabs.length-1)%tabs.length:event.key==='Home'?0:event.key==='End'?tabs.length-1:-1;if(n<0)return;event.preventDefault();history.replaceState(null,'','#'+tabs[n].dataset.tab);select(tabs[n].dataset.tab,true);});
    });
    window.addEventListener('hashchange',navigateHash);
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
