// Hide Grabber Hook - Hook-based tweak: Hide Grabber Hook (_UIGrabber setHidden:). Lightweight setter hook.
let on = true;
hook("_UIGrabber", "setHidden:", (self, orig, ...args) => {
  try { if (on && !!pref("enabled")) { return orig(1); } } catch (e) {}
  return orig(...args);
});
onSwitch(s => { on = s; }); onPrefs(() => {});
log("Hide Grabber Hook loaded");
