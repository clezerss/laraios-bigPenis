// Hide Widget Footer Alpha - Hook-based tweak: Hide Widget Footer Alpha (SBHWidgetStackFooterView setAlpha:). Lightweight setter hook.
let on = true;
hook("SBHWidgetStackFooterView", "setAlpha:", (self, orig, ...args) => {
  try { if (on && !!pref("enabled")) { return orig(0); } } catch (e) {}
  return orig(...args);
});
onSwitch(s => { on = s; }); onPrefs(() => {});
log("Hide Widget Footer Alpha loaded");
