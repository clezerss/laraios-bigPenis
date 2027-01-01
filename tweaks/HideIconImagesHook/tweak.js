// Hide Icon Images Hook - Forces icon images alpha to 0 via hook (best-effort).
let on = true;
hook("SBIconImageView", "setAlpha:", (self, orig, ...args) => {
  try {
    if (on && !!pref("enabled")) { return orig(0); }
  } catch (e) {}
  return orig(...args);
});
onSwitch(s => { on = s; });
onPrefs(() => {});
log("Hide Icon Images Hook loaded");
