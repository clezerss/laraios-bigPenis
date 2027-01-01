// Grabber Alpha Hook - Hook-based tweak: Grabber Alpha Hook (_UIGrabber setAlpha:). Lightweight setter hook.
let on = true;
hook("_UIGrabber", "setAlpha:", (self, orig, ...args) => {
  try { if (on && !!pref("enabled")) { return orig(0); } } catch (e) {}
  return orig(...args);
});
onSwitch(s => { on = s; }); onPrefs(() => {});
log("Grabber Alpha Hook loaded");
