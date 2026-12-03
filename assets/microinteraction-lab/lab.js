"use strict";

const byId = id => document.getElementById(id);
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
const modeHints = {
  direct: "状态在输入后直接切换。",
  subtle: "观察短过渡如何连接相邻状态。",
  strong: "放慢过渡，观察下一次操作会不会受影响。"
};
function showMode() {
  const mode = document.querySelector('input[name="mode"]:checked').value;
  document.documentElement.dataset.mode = mode;
  byId("mode-hint").textContent = reducedMotion.matches
    ? "系统已开启减少动态效果。三种模式均直接呈现状态。"
    : modeHints[mode];
}
for (const radio of document.querySelectorAll('input[name="mode"]')) radio.addEventListener("change", showMode);
reducedMotion.addEventListener("change", showMode);
showMode();

const action = byId("action");
let snapshots = 0;
action.addEventListener("click", () => { byId("action-count").textContent = String(++snapshots); });
byId("disable-action").addEventListener("change", event => { action.disabled = event.target.checked; });

const toggle = byId("notify-switch");
toggle.addEventListener("click", () => {
  const next = toggle.getAttribute("aria-checked") !== "true";
  toggle.setAttribute("aria-checked", String(next));
  byId("switch-state").textContent = next ? "已开启" : "已关闭";
});

const menu = byId("menu");
const menuAnchor = byId("menu-anchor");
const menuTrigger = byId("menu-trigger");
const menuItems = Array.from(menu.querySelectorAll('[role="menuitem"]'));
function placeMenu() {
  const anchor = menuTrigger.getBoundingClientRect();
  const below = Math.max(0, innerHeight - anchor.bottom - 8);
  const above = Math.max(0, anchor.top - 8);
  const openAbove = below < menu.scrollHeight + 2 && above > below;
  menu.dataset.side = openAbove ? "above" : "below";
  menu.style.setProperty("--menu-room", Math.max(0, openAbove ? above : below) + "px");
}
function openMenu(index = 0) {
  placeMenu();
  menu.inert = false;
  menu.setAttribute("aria-hidden", "false");
  menu.dataset.open = "true";
  menuTrigger.setAttribute("aria-expanded", "true");
  menuItems[index].focus({preventScroll: true});
}
function closeMenu(returnFocus) {
  if (menu.dataset.open !== "true") return;
  menu.dataset.open = "false";
  menuTrigger.setAttribute("aria-expanded", "false");
  if (returnFocus) menuTrigger.focus({preventScroll: true});
  menu.inert = true;
  menu.setAttribute("aria-hidden", "true");
}
menuTrigger.addEventListener("click", () => {
  if (menu.dataset.open === "true") closeMenu(true);
  else openMenu();
});
menuTrigger.addEventListener("keydown", event => {
  if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
  event.preventDefault();
  openMenu(event.key === "ArrowUp" ? menuItems.length - 1 : 0);
});
menu.addEventListener("keydown", event => {
  const current = menuItems.indexOf(document.activeElement);
  let next;
  switch (event.key) {
    case "ArrowDown": next = (current + 1) % menuItems.length; break;
    case "ArrowUp": next = (current + menuItems.length - 1) % menuItems.length; break;
    case "Home": next = 0; break;
    case "End": next = menuItems.length - 1; break;
    case "Escape": event.preventDefault(); closeMenu(true); return;
    case "Tab": closeMenu(true); return;
    default: return;
  }
  event.preventDefault();
  menuItems[next].focus();
});
menu.addEventListener("click", event => {
  const item = event.target.closest('[role="menuitem"]');
  if (!item) return;
  byId("menu-result").textContent = "当前为 " + item.textContent;
  closeMenu(true);
});
document.addEventListener("pointerdown", event => {
  if (!menuAnchor.contains(event.target)) closeMenu(menu.contains(document.activeElement));
});
document.addEventListener("focusin", event => {
  if (!menuAnchor.contains(event.target)) closeMenu(false);
});
function updateMenuPosition() { if (menu.dataset.open === "true") placeMenu(); }
window.addEventListener("resize", updateMenuPosition);
window.addEventListener("scroll", updateMenuPosition, {passive: true});

const layer = byId("dialog-layer");
const workspace = byId("workspace");
const dialogTrigger = byId("dialog-trigger");
const dialogInput = byId("dialog-note");
const firstFocus = dialogInput;
const lastFocus = byId("dialog-accept");
let savedNote = byId("dialog-result").textContent;
function openDialog() {
  closeMenu(false);
  layer.inert = false;
  layer.setAttribute("aria-hidden", "false");
  layer.dataset.open = "true";
  dialogInput.value = savedNote;
  firstFocus.focus({preventScroll: true});
  workspace.inert = true;
  document.body.style.overflow = "hidden";
}
function closeDialog(save) {
  if (layer.dataset.open !== "true") return;
  if (save) {
    savedNote = dialogInput.value.trim();
    byId("dialog-result").textContent = savedNote || "暂无备注";
  }
  layer.dataset.open = "false";
  workspace.inert = false;
  document.body.style.overflow = "";
  dialogTrigger.focus({preventScroll: true});
  layer.inert = true;
  layer.setAttribute("aria-hidden", "true");
}
dialogTrigger.addEventListener("click", openDialog);
byId("dialog-close").addEventListener("click", () => closeDialog(false));
lastFocus.addEventListener("click", () => closeDialog(true));
let pressedOutside = false;
layer.addEventListener("pointerdown", event => { pressedOutside = !byId("dialog").contains(event.target); });
layer.addEventListener("click", event => {
  if (pressedOutside && !byId("dialog").contains(event.target)) closeDialog(false);
  pressedOutside = false;
});
document.addEventListener("keydown", event => {
  if (layer.dataset.open !== "true" || event.isComposing) return;
  if (event.key === "Escape") { event.preventDefault(); closeDialog(false); return; }
  if (event.key !== "Tab") return;
  const atStart = event.shiftKey && document.activeElement === firstFocus;
  const atEnd = !event.shiftKey && document.activeElement === lastFocus;
  if (atStart || atEnd) {
    event.preventDefault();
    (atStart ? lastFocus : firstFocus).focus();
  }
});

const tabRail = byId("tabs");
const tabs = Array.from(tabRail.querySelectorAll('[role="tab"]'));
function selectTab(index) {
  tabRail.parentElement.dataset.switched = "true";
  tabs.forEach((tab, i) => {
    const selected = i === index;
    tab.setAttribute("aria-selected", String(selected));
    tab.tabIndex = selected ? 0 : -1;
    byId(tab.getAttribute("aria-controls")).hidden = !selected;
  });
  byId("tab-marker").style.setProperty("--tab-offset", index * 100 + "%");
}
tabs.forEach((tab, index) => {
  tab.addEventListener("click", () => selectTab(index));
  tab.addEventListener("keydown", event => {
    let next;
    switch (event.key) {
      case "ArrowLeft": next = (index + tabs.length - 1) % tabs.length; break;
      case "ArrowRight": next = (index + 1) % tabs.length; break;
      case "Home": next = 0; break;
      case "End": next = tabs.length - 1; break;
      default: return;
    }
    event.preventDefault();
    tabs[next].focus();
    selectTab(next);
  });
});

const disclosure = byId("disclosure-trigger");
const folded = byId("disclosure-panel");
disclosure.addEventListener("click", () => {
  const next = folded.dataset.open !== "true";
  disclosure.setAttribute("aria-expanded", String(next));
  if (!next && folded.contains(document.activeElement)) disclosure.focus();
  folded.inert = !next;
  folded.setAttribute("aria-hidden", String(!next));
  folded.dataset.open = String(next);
});
