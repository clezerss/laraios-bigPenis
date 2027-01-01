// No Banner Background Hook - Hides notification banner background.
let on = true;
hook("NCNotificationShortLookView", "setAlpha:", (self, orig, ...args) => {
  try {
    if (on && !!pref("enabled")) { return orig(0.0); }
  } catch (e) {}
  return orig(...args);
});
onSwitch(s => { on = s; });
onPrefs(() => {});
log("No Banner Background Hook loaded");
