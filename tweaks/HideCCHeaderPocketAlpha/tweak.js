// Hide CC Header Pocket Alpha - Hook-based tweak: Hide CC Header Pocket Alpha (CCUIHeaderPocketView setAlpha:). Lightweight setter hook.
let on = true;
hook("CCUIHeaderPocketView", "setAlpha:", (self, orig, ...args) => {
  try { if (on && !!pref("enabled")) { return orig(0); } } catch (e) {}
  return orig(...args);
});
onSwitch(s => { on = s; }); onPrefs(() => {});
log("Hide CC Header Pocket Alpha loaded");
