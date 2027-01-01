// Dock Recents Alpha Hook - Hook-based tweak: Dock Recents Alpha Hook (SBFloatingDockRecentAppsView setAlpha:). Lightweight setter hook.
let on = true;
hook("SBFloatingDockRecentAppsView", "setAlpha:", (self, orig, ...args) => {
  try { if (on && !!pref("enabled")) { return orig(0); } } catch (e) {}
  return orig(...args);
});
onSwitch(s => { on = s; }); onPrefs(() => {});
log("Dock Recents Alpha Hook loaded");
