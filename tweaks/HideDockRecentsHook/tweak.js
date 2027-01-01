// Hide Dock Recents Hook - Hook-based tweak: Hide Dock Recents Hook (SBFloatingDockRecentAppsView setHidden:). Lightweight setter hook.
let on = true;
hook("SBFloatingDockRecentAppsView", "setHidden:", (self, orig, ...args) => {
  try { if (on && !!pref("enabled")) { return orig(1); } } catch (e) {}
  return orig(...args);
});
onSwitch(s => { on = s; }); onPrefs(() => {});
log("Hide Dock Recents Hook loaded");
