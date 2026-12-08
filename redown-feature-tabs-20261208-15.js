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
      if(focus)active.focus({preventScroll:true});
    };
    // A single presentation anchor for every top-level feature tab.
    const anchor = document.getElementById('feature-start');
    const header = document.querySelector('.site-header');
    const known = id => id === 'mainstream' || tabs.some(t=>t.dataset.tab===id);
    const subsection = id => /^r2-0[1-7]$/.test(id);
    let presentation = 0;
    const align = (element, id) => {
      const ticket = ++presentation;
      requestAnimationFrame(() => requestAnimationFrame(() => {
        if (ticket !== presentation || location.hash.slice(1) !== id || !element) return;
        const gap = 18;
        const headerHeight = header?.getBoundingClientRect().height || 0;
        const top = window.scrollY + element.getBoundingClientRect().top - headerHeight - gap;
        window.scrollTo({top:Math.max(0,top),behavior:'instant'});
      }));
    };
    const navigateHash = () => {
      const id = location.hash.slice(1);
      ++presentation;
      select(id);
      if (subsection(id)) align(document.getElementById(id),id);
      else if (known(id)) align(anchor,id);
    };
    const activate = (id,focus=false) => {
      if (location.hash !== '#'+id) history.pushState(null,'','#'+id);
      ++presentation;
      select(id,focus);
      align(anchor,id);
    };
    navigateHash();
    tabs.forEach((tab,i)=>{
      tab.addEventListener('click',event=>{
        if (event.button!==0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
        event.preventDefault();activate(tab.dataset.tab);
      });
      tab.addEventListener('keydown',event=>{
        const n=event.key==='ArrowRight'?(i+1)%tabs.length:event.key==='ArrowLeft'?(i+tabs.length-1)%tabs.length:event.key==='Home'?0:event.key==='End'?tabs.length-1:-1;
        if(n<0)return;event.preventDefault();activate(tabs[n].dataset.tab,true);
      });
    });
    // Header and in-panel product/provider links share the same alignment.
    for (const link of document.querySelectorAll('a[href*="#"]')) {
      if (link.matches('[data-tab]')) continue;
      const id = link.hash.slice(1);
      if (!known(id) && !subsection(id)) continue;
      const page = link.pathname.replace(/\.html$/,'').replace(/\/$/,'');
      if (page !== location.pathname.replace(/\.html$/,'').replace(/\/$/,'')) continue;
      link.addEventListener('click',event=>{
        if (event.button!==0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        if (subsection(id)) {
          if(location.hash !== '#'+id) history.pushState(null,'','#'+id);
          navigateHash();
        } else activate(id);
      });
    }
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
