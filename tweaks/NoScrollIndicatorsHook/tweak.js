// No Scroll Indicators Hook - Hides scroll indicators via hook.
let on = true;
hook("_UIScrollViewScrollIndicator", "setAlpha:", (self, orig, ...args) => {
  try {
    if (on && !!pref("enabled")) { return orig(0); }
  } catch (e) {}
  return orig(...args);
});
onSwitch(s => { on = s; });
onPrefs(() => {});
log("No Scroll Indicators Hook loaded");
