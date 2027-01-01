// Hide Lock Date Subtitle Alpha - Hook-based tweak: Hide Lock Date Subtitle Alpha (SBFLockScreenDateSubtitleView setAlpha:). Lightweight setter hook.
let on = true;
hook("SBFLockScreenDateSubtitleView", "setAlpha:", (self, orig, ...args) => {
  try { if (on && !!pref("enabled")) { return orig(0); } } catch (e) {}
  return orig(...args);
});
onSwitch(s => { on = s; }); onPrefs(() => {});
log("Hide Lock Date Subtitle Alpha loaded");
