// No Icon Badge Hook - Forces icon badge alpha to 0.
let on = true;
hook("SBIconBadgeView", "setAlpha:", (self, orig, ...args) => {
  try {
    if (on && !!pref("enabled")) { return orig(0); }
  } catch (e) {}
  return orig(...args);
});
onSwitch(s => { on = s; });
onPrefs(() => {});
log("No Icon Badge Hook loaded");
