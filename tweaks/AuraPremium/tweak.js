// Aura Premium - all-in-one SpringBoard polish.
// Design goals: safe, lightweight, no heavy hooks, survives jinsb close (lives in SpringBoard), clean on/off.
log("Aura Premium loading on", device.model, "iOS", device.system);

function boolPref(key) { return !!pref(key); }
function numPref(key, fallback) {
  const v = Number(pref(key));
  return isFinite(v) ? v : fallback;
}

function safeSetHidden(view, hidden) {
  try {
    if (!view) return;
    if (view.isHidden() !== hidden) {
      whenGone(view, "setHidden:", 0);
      view.setHidden_(hidden);
    }
  } catch (e) { /* view may be gone mid-loop */ }
}

function safeSetAlpha(view, alpha) {
  try {
    if (!view) return;
    const a = Number(alpha);
    if (!isFinite(a)) return;
    whenGone(view, "setAlpha:", 1);
    // avoid redundant calls
    const cur = Number(view.alpha ? view.alpha() : 1);
    if (Math.abs(cur - a) > 0.01) view.setAlpha_(a);
  } catch (e) {}
}

function applyDock(on) {
  const clearBg = on && boolPref("clearDockBg");
  const hideShadow = on && boolPref("clearDockShadow");
  for (const platter of views("SBFloatingDockPlatterView")) {
    try {
      whenGone(platter, "sbh_applyDockGlass", 0);
      const has = !!platter.sbh_hasGlass();
      if (clearBg && has) platter.sbh_removeGlass();
      else if (!clearBg && !has) platter.sbh_applyDockGlass();
      for (const part of platter.subviews()) {
        if (String(part.class()) !== "UIImageView") continue;
        safeSetHidden(part, hideShadow);
      }
    } catch (e) {}
  }
}

function applyPageDots(on) {
  const hide = on && boolPref("hidePageDots");
  for (const v of views("SBIconListPageControl")) safeSetHidden(v, hide);
  // Some iOS layouts use a different class name
  for (const v of views("SBIconPageIndicatorImageSetResult")) safeSetHidden(v, hide);
}

function applyHomeBar(on) {
  const hide = on && boolPref("hideHomeBar");
  // Common home bar classes across iOS versions
  const names = ["MTLumaDodgePillView", "MTEdgeDisclosureView", "_UIStatusBarForegroundView"]; // last is not home bar; avoid
  for (const v of views("MTLumaDodgePillView")) safeSetHidden(v, hide);
}

function applyFolderBg(on) {
  const clear = on && boolPref("clearFolderBg");
  for (const v of views("SBFolderBackgroundView")) {
    try {
      whenGone(v, "setHidden:", 0);
      if (clear) safeSetAlpha(v, 0.0);
      else safeSetAlpha(v, 1.0);
    } catch (e) {}
  }
}

function applyFolderTitle(on) {
  const hide = on && boolPref("hideFolderTitle");
  for (const v of views("SBFolderTitleTextField")) safeSetHidden(v, hide);
}

function applyWidgetFooter(on) {
  const hide = on && boolPref("hideWidgetFooter");
  // common widget footer/label classes
  for (const name of ["WGWidgetListFooterView", "SBHWidgetStackFooterView", "_UIWidgetStackFooterView"]) {
    for (const v of views(name)) safeSetHidden(v, hide);
  }
}

function applyBadges(on) {
  const hide = on && boolPref("hideBadges");
  for (const v of views("SBIconBadgeView")) safeSetHidden(v, hide);
  for (const v of views("SBHIconAccessoryCountedMapImageView")) safeSetHidden(v, hide);
}

function applyOpaqueFolders(on) {
  // Best-effort: adjust folder icon background alpha
  const solid = on && boolPref("opaqueFolders");
  for (const v of views("SBFolderIconBackgroundView")) {
    try {
      whenGone(v, "setAlpha:", 1);
      safeSetAlpha(v, solid ? 1.0 : 0.7);
    } catch (e) {}
  }
}

function applyAll(on) {
  applyDock(on);
  applyPageDots(on);
  applyHomeBar(on);
  applyFolderBg(on);
  applyFolderTitle(on);
  applyWidgetFooter(on);
  applyBadges(on);
  applyOpaqueFolders(on);
}

let enabled = true;
applyAll(enabled);

// Re-apply periodically for views created later (rotation/new pages/folders opened).
// 5s is cheap and avoids heavy hooks.
every(5, () => applyAll(enabled));

onPrefs(() => applyAll(enabled));
onSwitch(state => { enabled = state; applyAll(enabled); });

// Icon label hook: cheap, runs only when SpringBoard sets label alpha (not per-frame).
hook("SBIconView", "setIconLabelAlpha:", (self, orig, alpha) => {
  try {
    if (!enabled) return orig(alpha);
    if (boolPref("hideIconLabels")) return orig(0);
    const pct = numPref("labelAlpha", 100);
    if (pct >= 100) return orig(alpha);
    const clamped = Math.max(0, Math.min(100, pct));
    return orig(alpha * (clamped / 100));
  } catch (e) {
    return orig(alpha);
  }
});
