(() => {
  for (const catalog of document.querySelectorAll(".product-catalog")) {
    const tabs = [...catalog.querySelectorAll(".pc-tabs [role=tab]")];
    const panels = [...catalog.querySelectorAll(":scope > .pc-grid")];
    if (!tabs.length || tabs.length !== panels.length || catalog.dataset.initialized) continue;
    catalog.dataset.initialized = "true";

    const prefix = "product-catalog-" + crypto.getRandomValues(new Uint32Array(1))[0];
    let observer;
    let selected = -1;
    function select(index) {
      if (selected === index) return;
      selected = index;
      observer?.disconnect();
      tabs.forEach((tab, i) => {
        const active = i === index;
        tab.setAttribute("aria-selected", String(active));
        tab.tabIndex = active ? 0 : -1;
        panels[i].hidden = !active;
      });
      if (!("IntersectionObserver" in window)) return;
      const cards = panels[index].querySelectorAll(".pc-card");
      observer = new IntersectionObserver((entries, current) => {
        if (current !== observer) return;
        for (const { target, isIntersecting } of entries) {
          if (!isIntersecting) continue;
          target.dataset.entrance = "visible";
          current.unobserve(target);
        }
      });
      for (const card of cards) {
        card.dataset.entrance = "pending";
        observer.observe(card);
      }
    }

    tabs.forEach((tab, i) => {
      const panel = panels[i];
      tab.id = prefix + "-tab-" + i;
      panel.id = prefix + "-panel-" + i;
      tab.setAttribute("aria-controls", panel.id);
      panel.setAttribute("aria-labelledby", tab.id);
      tab.addEventListener("click", () => select(i));
      tab.addEventListener("keydown", event => {
        const next = {
          ArrowRight: (i + 1) % tabs.length,
          ArrowLeft: (i + tabs.length - 1) % tabs.length,
          Home: 0,
          End: tabs.length - 1
        }[event.key];
        if (next === undefined) return;
        event.preventDefault();
        select(next);
        tabs[next].focus();
      });
    });
    select(0);
  }
})();
