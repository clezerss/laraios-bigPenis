// No Library Pod Hook - Hides App Library pod view via hook.
let on = true;
hook("SBHLibraryPodView", "setHidden:", (self, orig, ...args) => {
  try {
    if (on && !!pref("enabled")) { return orig(1); }
  } catch (e) {}
  return orig(...args);
});
onSwitch(s => { on = s; });
onPrefs(() => {});
log("No Library Pod Hook loaded");
