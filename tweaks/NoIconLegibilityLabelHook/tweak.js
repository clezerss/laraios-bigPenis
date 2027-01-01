// No Icon Legibility Label Hook - Hides icon legibility labels via hook.
let on = true;
hook("SBIconLegibilityLabelView", "setHidden:", (self, orig, ...args) => {
  try {
    if (on && !!pref("enabled")) { return orig(1); }
  } catch (e) {}
  return orig(...args);
});
onSwitch(s => { on = s; });
onPrefs(() => {});
log("No Icon Legibility Label Hook loaded");
