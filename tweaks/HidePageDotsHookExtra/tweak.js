// Hide Page Dots Hook Extra - Hook-based tweak: Hide Page Dots Hook Extra (SBIconListPageControl setHidden:). Lightweight setter hook.
let on = true;
hook("SBIconListPageControl", "setHidden:", (self, orig, ...args) => {
  try { if (on && !!pref("enabled")) { return orig(1); } } catch (e) {}
  return orig(...args);
});
onSwitch(s => { on = s; }); onPrefs(() => {});
log("Hide Page Dots Hook Extra loaded");
